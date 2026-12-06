# Church outreach

`churches.csv` in this public repo is a status list only: church names, cities, websites, and whether a message was sent or a reply came back. **Email addresses are not stored here.** Friday reads this file for counts and the names of churches that replied; she does not need the addresses.

The full contact list, including emails, lives in the private repo [RecreationalViper/agent-hq-private](https://github.com/RecreationalViper/agent-hq-private) (`churches.csv`). The Church Outreach workflow checks that repo out to `.private/` (gitignored in this repo) using the existing `GH_DISPATCH_TOKEN` secret, then writes status updates back to both places.

To preview a send locally, put a copy of the private file at `outreach/churches.private.csv` or `.private/churches.csv` (both are gitignored) and run `node tools/outreach.mjs --preview`. That command sends nothing.
