#!/usr/bin/env bash
# Installs the Cinderhold game server on a fresh Ubuntu or Debian server. Safe to run again: it repairs and updates.
#   sudo bash install.sh [web address]
# Without an address it uses the name the server already has, or a free one made from its number.
set -euo pipefail
REPO=${REPO:-https://github.com/gamecreationtech/cinderhold.git}; BRANCH=${BRANCH:-online}; DIR=/opt/cinderhold; SITES=${SITES:-https://gamecreationtech.github.io}; NODE=22
say() { printf '\n\033[1;33m%s\033[0m\n' "$*"; }; die() { printf '\n\033[1;31mSTOPPED: %s\033[0m\nSend this message to Claude.\n' "$*"; exit 1; }
trap 'die "line $LINENO did not work"' ERR
[ "$(id -u)" = 0 ] || die 'start the command with sudo'
. /etc/os-release; case "$ID" in ubuntu|debian) ;; *) die "this needs Ubuntu or Debian, and this is $ID" ;; esac
export DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a
say '1 of 6  Getting the tools'
apt-get -o DPkg::Lock::Timeout=300 -qq update; apt-get -o DPkg::Lock::Timeout=300 -qq install -y git curl ca-certificates xz-utils caddy ufw unattended-upgrades dnsutils >/dev/null
say "2 of 6  Getting Node $NODE"
if ! /opt/node/bin/node -v 2>/dev/null | grep -q "^v$NODE\."; then
  case "$(uname -m)" in x86_64) A=x64 ;; aarch64) A=arm64 ;; *) die "unknown processor $(uname -m)" ;; esac
  T=$(mktemp -d); B=${NODEDIST:-https://nodejs.org/dist/latest-v$NODE.x}; curl -fsSL "$B/SHASUMS256.txt" -o "$T/sums"; F=$(grep -o "node-v$NODE[0-9.]*-linux-$A.tar.xz" "$T/sums" | head -1); curl -fsSL "$B/$F" -o "$T/$F"; (cd "$T" && grep " $F\$" sums | sha256sum -c --quiet -) || die 'the Node download is damaged'
  rm -rf /opt/node; mkdir -p /opt/node; tar -xJf "$T/$F" -C /opt/node --strip-components=1; rm -rf "$T"; fi
say '3 of 6  Getting the game server'
id cinder >/dev/null 2>&1 || useradd --system --home-dir "$DIR" --shell /usr/sbin/nologin cinder
if [ ! -d "$DIR/.git" ]; then rm -rf "$DIR"; git clone -q --depth 1 --filter=blob:none --no-checkout -b "$BRANCH" "$REPO" "$DIR"; git -C "$DIR" sparse-checkout set --no-cone '/js/' '/server/' '/a/meta.json'; git -C "$DIR" checkout -q "$BRANCH"; fi
cat > /usr/local/bin/cinderhold-update <<'U'
#!/usr/bin/env bash
# Gets a new version of the server when there is one, and only when nobody is playing. "now" does it straight away
set -euo pipefail; exec 9>/run/cinderhold-update.lock; flock -n 9 || exit 0; cd /opt/cinderhold; B=$(git rev-parse --abbrev-ref HEAD); git fetch -q --depth 1 origin "$B"; [ "$(git rev-parse HEAD)" != "$(git rev-parse FETCH_HEAD)" ] || [ "${1:-}" = now ] || exit 0
H=$(curl -fsS -m 5 http://127.0.0.1:8080/health || echo 'ok rooms 0'); case "$H" in *'rooms 0'*) ;; *) [ "${1:-}" = now ] || exit 0 ;; esac
git reset -q --hard FETCH_HEAD; cd server; PATH=/opt/node/bin:$PATH npm ci --omit=dev --silent --no-audit --no-fund --ignore-scripts; systemctl restart cinderhold; echo "updated to $(git rev-parse --short HEAD)"
U
chmod 755 /usr/local/bin/cinderhold-update; (cd "$DIR/server" && PATH=/opt/node/bin:$PATH npm ci --omit=dev --silent --no-audit --no-fund --ignore-scripts)
say '4 of 6  Finding its web address'
IP=$(curl -4 -fsS -m 10 https://api.ipify.org || hostname -I | awk '{print $1}'); [ -n "$IP" ] || die 'this server has no public number'
good() { [ -n "$1" ] && [ "$(dig +short A "$1" @1.1.1.1 | tail -1)" = "$IP" ]; }
NAME=${1:-}; if [ -n "$NAME" ]; then good "$NAME" || die "$NAME does not point to $IP yet"; else for N in "$(dig +short -x "$IP" @1.1.1.1 | head -1 | sed 's/\.$//')" "$(hostname -f 2>/dev/null)" "${IP//./-}.sslip.io"; do if good "$N"; then NAME=$N; break; fi; done; fi; [ -n "$NAME" ] || die 'no web address found'
say '5 of 6  Starting it'
MEM=$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo); ROOMS=$(( (MEM - 700) / 130 )); CPU=$(( $(nproc) * 8 )); [ $ROOMS -le $CPU ] || ROOMS=$CPU; [ $ROOMS -ge 2 ] || ROOMS=2
cat > /etc/systemd/system/cinderhold.service <<U
[Unit]
Description=Cinderhold game server
After=network-online.target
Wants=network-online.target
[Service]
User=cinder
WorkingDirectory=$DIR/server
ExecStart=/opt/node/bin/node main.mjs
Environment=PORT=8080 HOST=127.0.0.1 PROXY=1 ORIGINS=$SITES MAXROOMS=$ROOMS NODE_ENV=production
Restart=always
RestartSec=2
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
CapabilityBoundingSet=
[Install]
WantedBy=multi-user.target
U
cat > /etc/systemd/system/cinderhold-update.service <<U
[Unit]
Description=Look for a new Cinderhold server
[Service]
Type=oneshot
ExecStart=/usr/local/bin/cinderhold-update
U
cat > /etc/systemd/system/cinderhold-update.timer <<U
[Unit]
Description=Look for a new Cinderhold server every 5 minutes
[Timer]
OnBootSec=3min
OnUnitActiveSec=5min
[Install]
WantedBy=timers.target
U
cat > /etc/caddy/Caddyfile <<U
$NAME {
	reverse_proxy 127.0.0.1:8080
}
U
ufw allow 22/tcp >/dev/null; for P in $(sshd -T 2>/dev/null | awk '$1=="port"{print $2}'); do ufw allow "$P/tcp" >/dev/null; done; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; ufw --force enable >/dev/null
systemctl daemon-reload; systemctl enable -q cinderhold cinderhold-update.timer caddy; systemctl restart cinderhold caddy; systemctl start cinderhold-update.timer
say '6 of 6  Testing it from the outside (this can take a minute)'
for I in $(seq 1 30); do sleep 4; if curl -fsS -m 8 "https://$NAME/health" 2>/dev/null | grep -q '^ok'; then printf '\n\033[1;32m================================================\n  IT WORKS. Send this address to Claude:\n\n  %s\n================================================\033[0m\n' "$NAME"; exit 0; fi; done
trap - ERR; echo; echo '--- game server'; systemctl is-active cinderhold || true; journalctl -u cinderhold -n 8 --no-pager || true; echo '--- web address'; journalctl -u caddy -n 12 --no-pager | cut -c1-300 || true; die "the server was installed, but $NAME does not answer yet"
