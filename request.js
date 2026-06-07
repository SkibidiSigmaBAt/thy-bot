const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const numset = '0123456789'.split('')

const random = (x = 0, y = 1) => Math.floor(Math.random() * (y - x + 1)) + x;
const generateId = (len, numbersOnly) => {
    const set = numbersOnly ? numset : charset
    let r = '';
    for (let i = 0; i < len; i++) {
        r += set[random(0, set.length - 1)]
    }
    return r
}

const request = async (url) => {
    try {
        const isRoblox = /https?:\/\/\w+\.roblox\.com/.test(url);
        const headers = isRoblox ? {} : {
            "traceparent": `00-${generateId(49)}-00`,
            "Roblox-Id": generateId(16, true),
            "User-Agent": "Roblox/WinInet",
            "Krnl-Fingerprint": generateId(16)
        };
        const res = await fetch(url, { headers });
        if (!res.ok) return [ false, `> Unable to fetch url, message: ${res.status}: ${res.statusText}` ];
        const content = await res.text();
        return [ true, content ];
    } catch (err) {
        console.error("fetch error", err)
        return [ false, "> Unable to fetch url, message: Unable to establish connection." ]
    }
}

const arg = process.argv[2]
;(async () => {
    if(!arg) return;
    const [ success, content ] = await request(arg)
    if(!success) console.error("Unable to fetch request.")
    console.log(content)
})();

module.exports = request
