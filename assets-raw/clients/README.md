# Client Portfolio Raw Artwork Drop Folder

Place cropped high-resolution artwork exported from the portfolio PDF inside `assets-raw/clients/<slug>/` using one folder per client slug:

- `shree-aaraike-hospital`
- `adarsh-hospital`
- `sadbhava-hospital`
- `bilva-hospital`
- `brain-and-minds-hospital`
- `brainix`
- `kamareddy-hospital`
- `arka-diagnostic-and-scanning-centre`
- `gurusharan-arthritis-and-rheumatology-clinic`
- `basaveshwar-hospital`
- `heartcare-clinic`
- `janani-hospital`
- `shankars-eye-hospital`
- `atharva-chest-hospital`

## Naming Convention
- Hero image: `<slug>--hero.png` or `<slug>--hero.jpg`
- Gallery items: `<slug>--<category>--<nn>.png` or `.jpg` (e.g. `adarsh-hospital--hoarding--01.png`)

Allowed `<category>` values:
`logo`, `brand-kit`, `building-branding`, `hoarding`, `flyer`, `brochure`, `file-design`, `stationery`, `ambulance`, `social`, `carousel`, `poster`, `standee`, `banner`, `packaging`, `invitation`, `internal`.

Run `npm run images:clients` after adding raw images to generate responsive 600w/1200w/1600w WebPs, 1200x630 OG cards (`og.jpg`), dominant colours, and `src/data/client-images.generated.json`.
