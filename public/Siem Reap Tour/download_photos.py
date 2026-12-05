import json, os, re, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
AGENT = {"User-Agent": "SiemReapTourFolder/1.0 (personal trip planning)"}
PER_STOP = 3
STOPS = [
    {
        "folder": "Day 1 Angkor Highlights/01 Angkor Wat",
        "search": "Angkor Wat sunrise"
    },
    {
        "folder": "Day 1 Angkor Highlights/02 Angkor Thom and Bayon",
        "search": "Bayon temple Angkor"
    },
    {
        "folder": "Day 1 Angkor Highlights/03 Ta Prohm",
        "search": "Ta Prohm temple"
    },
    {
        "folder": "Day 1 Angkor Highlights/04 Pre Rup",
        "search": "Pre Rup temple"
    },
    {
        "folder": "Day 1 Angkor Highlights/05 Pub Street",
        "search": "Pub Street Siem Reap"
    },
    {
        "folder": "Day 2 Temples and Circus/01 Banteay Srei",
        "search": "Banteay Srei"
    },
    {
        "folder": "Day 2 Temples and Circus/02 Banteay Samre",
        "search": "Banteay Samre"
    },
    {
        "folder": "Day 2 Temples and Circus/03 Preah Khan",
        "search": "Preah Khan Angkor"
    },
    {
        "folder": "Day 2 Temples and Circus/04 Neak Pean",
        "search": "Neak Pean"
    },
    {
        "folder": "Day 2 Temples and Circus/05 Phare Circus",
        "search": "Phare circus Siem Reap"
    },
    {
        "folder": "Day 3 Culture and Tonle Sap/01 Angkor National Museum",
        "search": "Angkor National Museum"
    },
    {
        "folder": "Day 3 Culture and Tonle Sap/02 Old Market",
        "search": "Psar Chas Siem Reap"
    },
    {
        "folder": "Day 3 Culture and Tonle Sap/03 Kampong Phluk",
        "search": "Kampong Phluk"
    },
    {
        "folder": "Day 3 Culture and Tonle Sap/04 Tonle Sap Sunset",
        "search": "Tonle Sap sunset"
    }
]

def get(url):
    request = urllib.request.Request(url, headers=AGENT)
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()

def clean(html):
    return re.sub("<[^>]+>", "", html).strip()

def download(stop, base):
    folder = os.path.join(base, *stop["folder"].split("/"))
    os.makedirs(folder, exist_ok=True)
    query = urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": stop["search"] + " filetype:bitmap", "gsrnamespace": 6,
        "gsrlimit": 10, "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata", "iiurlwidth": 1600})
    pages = json.loads(get(API + "?" + query)).get("query", {}).get("pages", {})
    saved, credits = 0, []
    for page in sorted(pages.values(), key=lambda p: p.get("index", 0)):
        info = page["imageinfo"][0]
        if info.get("mime") != "image/jpeg":
            continue
        name = "photo_%d.jpg" % (saved + 1)
        data = get(info.get("thumburl") or info["url"])
        with open(os.path.join(folder, name), "wb") as f:
            f.write(data)
        meta = info.get("extmetadata", {})
        credits.append("%s | %s | %s | %s" % (
            name, clean(meta.get("Artist", {}).get("value", "unknown")),
            meta.get("LicenseShortName", {}).get("value", "see source"),
            info.get("descriptionurl", "")))
        saved += 1
        time.sleep(1)
        if saved == PER_STOP:
            break
    with open(os.path.join(folder, "credits.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(credits))
    return saved

if __name__ == "__main__":
    base = os.path.dirname(os.path.abspath(__file__))
    for stop in STOPS:
        try:
            print(stop["folder"], "-", download(stop, base), "photos")
        except Exception as error:
            print(stop["folder"], "- failed:", error)
