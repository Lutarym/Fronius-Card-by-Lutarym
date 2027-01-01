# Fronius Card by Lutarym

**English** · [Deutsch](README.de.md) · [Français](README.fr.md) · [日本語](README.ja.md)

![Fronius Wattpilot card](docs/b91c9479-f1f4-498b-8d70-f5df855d02ab.png)

Lovelace card for the Fronius Wattpilot. It shows the housing with an animated LED ring. Additional information such as status, values, RFID chip and controls can be switched on in the editor.

**Version: 1.6.0** (shown in the editor below the “Name” field)

The interface is available in German, English, French and Japanese and follows the language set in Home Assistant.

The card needs the integration **Fronius Wattpilot by Lutarym** (`fronius_wattpilot_lutarym`). The regular Fronius integration does not support the Wattpilot.

The code has been tested with a simulated Home Assistant object. The visual editor and a test on a real Wattpilot are still outstanding.

## Features

- Housings for three designs: Go / Home (white), Flex Home (light), Flex Pro (anthracite)
- Animated LED ring, see the section “LED behaviour”
- The symbols on the card are buttons for the charging mode. The active mode lights up above its symbol.
- Visual editor in Home Assistant with selection fields
- Finds the entities of the integration automatically
- Additional information is off by default and can be switched on individually in the editor:
  - Status with the reason given by the device, and errors
  - Values: charging current, power, energy since plug-in, total energy
  - Active RFID chip with name and energy
  - Controls for charging current and charging mode (write to the device)
  - Cars taken automatically from the RFID chips of the integration, with photo or symbol and charging status

## Installation

### Via HACS

1. Open HACS, the three dots at the top right, then **Custom repositories**.
2. Enter the repository URL, category **Dashboard**.
3. Install the card in HACS and reload the browser.

### Manual

1. Copy the file `dist/Fronius-Card-by-Lutarym.js` to `/config/www/fronius-card-by-lutarym/`.
2. Add a resource under **Settings, Dashboards, Resources**:
   - URL: `/local/fronius-card-by-lutarym/Fronius-Card-by-Lutarym.js`
   - Type: JavaScript module
3. Reload the browser (Ctrl+F5).

## Demo mode

With “Demo mode (everything simulated)” in the editor the card shows sample values without a connection to the integration. All states change every 14 seconds. Buttons and controls only act in the simulation and do not write to a device. The demo mode is useful for trying out the layout.

## Configuration in the editor

1. Open the dashboard, **Edit**, then **Add card**.
2. Search for “Fronius” or choose the card under “Custom”.
3. Select the **Model** in the editor.
4. Switch on what you want under **Show additional information**.
5. Only enter something under **Set entities manually** if the automatic detection does not work.

## Configuration in YAML

This example is the minimum. The graphic is then the only thing shown:

```yaml
type: custom:fronius-card-by-lutarym
model: flex-home
max_current: 16
led_source: pv
```

With additional information:

```yaml
type: custom:fronius-card-by-lutarym
model: flex-pro
show_status: true
show_values: true
show_chip: true
show_controls: true
```

### Options

| Option | Required | Default | Meaning |
|---|---|---|---|
| `name` | no | Wattpilot | Name in the configuration |
| `model` | no | flex-home | `home` (Go / Home), `flex-home` or `flex-pro` |
| `max_current` | no | 16 | Maximum for the charging current control in amperes |
| `led_source` | no | pv | Colour of the LED ring when charging without PV surplus: `pv` (yellow), `battery` (green), `grid` (white) |
| `serial` | no | | Serial number if several Wattpilots are set up |
| `show_status` | no | false | Show status and errors |
| `show_values` | no | false | Show values |
| `show_chip` | no | false | Show RFID chip |
| `show_controls` | no | false | Show controls for charging current and charging mode |
| `show_car` | no | false | Show car photo with status badge |
| `vehicle` | no | none | Car shown when no chip is active: `none`, `vw-e-up` or `byd-dolphin-surf` |
| `car_style` | no | flow | How the charging status is shown on the car: `flow` (dots run to the car), `badge` (symbol on the photo), `diagram` (sun, wallbox, car), `glow` (glow around the photo in the status colour) |
| `layout` | no | landscape | Orientation of the card: `landscape` (wallbox on the left, car, status and values on the right), `portrait` (everything stacked). Selectable in the editor under “Orientation” |
| `show_log` | no | false | Show the charging log: total energy per registered RFID card from the integration, the active chip is highlighted |
| `chip_1` to `chip_10` | no | auto | Image for the chip in this slot of the Wattpilot: `auto` (photo by chip name, otherwise symbol), `vw-e-up`, `byd-dolphin-surf` or `icon` (symbol) |
| `chip_1_image` to `chip_10_image` | no | empty | Your own photo for this chip, e.g. `/local/autos/zoe.png`. Takes precedence |
| `demo` | no | false | Demo mode with simulated values |

The card reads the maximum charging current from the entity and limits it to `max_current`. For a Flex Home 11 C6, `max_current` therefore stays at 16.

### Setting entities manually (optional)

These options override the automatic detection. An entity set manually takes precedence.

| Option | Entity of the integration |
|---|---|
| `charging_current` | Charging current (number) |
| `power` | Charging power (sensor) |
| `car` | Car state (sensor) |
| `model_status` | Reason for charging or not charging (sensor) |
| `session_energy` | Energy since plug-in (sensor) |
| `total_energy` | Total energy (sensor) |
| `error` | Error state (sensor) |
| `mode` | Charging mode (select) |
| `active_card` | Active transaction (number) |
| `cards` | Registered RFID cards (sensor) |

You find the entity IDs of your instance under **Settings, Devices & services, Entities**.

### Automatic detection

The card reads the entity registry of Home Assistant. It recognises the entities of the integration by their unique ID, which consists of serial number and key. The detection does not depend on the language.

If the registry cannot be read, the card shows a notice. You then enter the entities manually in the editor. I have not checked whether users without administrator rights may read the registry.

## LED behaviour

**Taken from the Fronius manual:**
- At start-up the LEDs light up in rainbow colours.
- While charging, the LEDs that are not lit run in a circle.
- In case of an error the LEDs flash red. On the Flex model these are the upper LEDs, on the Home model all of them.

**How the card does it:**
- Charging with PV surplus: yellow. Otherwise the colour from `led_source`.
- Connected, waiting: blue.
- Charging complete: all LEDs green.
- The number of lit LEDs depends on the charging current.

**Assumptions not stated in the manual:**
- Duration of the rainbow at start-up: 3 seconds
- Flash interval for errors: 0.5 seconds
- Running in a circle: 6 LEDs per second

These values are constants at the beginning of the file and can be changed there.

## Chip display

The card reads the chips from the entities of the integration Fronius Wattpilot by Lutarym:

- Chip names and energy from “<chip name> total energy”, one entity per chip.
- The chip held to the device from “Active RFID card”.

Older versions of the integration do not have these entities. The card then reads “Registered Cards” and “Transaction”. There, the value 0 means no chip, 1 the first chip, 2 the second.

Only from version 2.9.0 does the integration also create the chip entities for devices that report their chips individually (keys `c0n` and following instead of the list `cards`).

I have not checked on a device whether the entity also shows a value when a chip is only held to it and no charging is in progress.

## Cars from the RFID chips

The card needs no setup for this. It reads all chips from the integration and treats each chip as a car. The car name is the chip name from the Wattpilot app. When a chip is held to the device, the card recognises it automatically and shows this car.

The image of the car is chosen like this:

1. If a photo of your own is set for the chip in the editor, the card shows it. Put photos for example in `/config/www/autos/` and enter them as `/local/autos/zoe.png`.
2. Otherwise it shows the photo selected in the editor, VW e-up or BYD Dolphin Surf Comfort.
3. If “Automatic” is set there (default), the card picks the photo by the chip name:
   - “e-up”, “eup”, “VW” or “Volkswagen” in the name: photo VW e-up
   - “Dolphin” or “BYD” in the name: photo BYD Dolphin Surf Comfort
4. If no photo fits, the card shows a car symbol. It takes the colour of the charging status.

If your own photo cannot be loaded, for example because of a wrong path, the card shows the symbol and writes a note to the browser console.

In the editor, “Cars (detected from the RFID chips)” lists every chip with its name, each with an image selection and a field for your own photo. Below it says what “Automatic” would show. The section appears as soon as the card has read chips.

If no chip is active, the card shows the car from the field “Car without active chip”. If “None” is set there, the car area is hidden until the next chip.

When a chip is held to the device, the following also applies:

- Above the values it says “Values for <car>”. Charging current, power and energy since plug-in then belong to this car.
- “Total with this chip” appears in addition.
- The charging log shows every car with its energy. Chips with the same photo model are combined. If a car has exactly one chip, its last charge from “<chip name> last charge energy” is shown there too.

A chip slot counts as known if it has a name or charged energy. The energy per chip is the sum that the Wattpilot stores for this chip, not a log of individual charges.

## Known limitations

- **Car photos:** The card currently contains no car photos. The symbol is shown. Your own photos can be added through `chip_1_image` to `chip_10_image` or for the field `vehicle` (placeholder until there are own images).
- **Car status:** The badge “Waiting for PV surplus” is derived (car connected and mode Eco). The integration does not report a separate status for it.

- **Graphic:** The housings are redrawn from the Fronius photos, not measured. Details may differ.
- **Visual editor:** The editor has not yet been tested in a real Home Assistant instance.
- **Error texts:** The card shows the texts of the integration in the language set in Home Assistant.
- **Several Wattpilots:** Without `serial` the card takes the first Wattpilot found.
- **Colour for grid or battery:** The card does not detect the source itself. The colour comes from `led_source`.
- **LED colours:** The colours come from a summary of the manual. I have not found a second source.
- **Unit of power:** The card converts watts to kilowatts if the entity states the unit W. The README of the integration points out that the scaling may differ. Please compare with the Wattpilot app.
- **Device test:** The card has not been tested on a real Wattpilot.

## Buttons on the card

- Lightning: Standard, leaf: Eco, clock: Next Trip. This assignment is an assumption because the manual does not describe the symbols.
- On the Go / Home model only leaf and clock can be seen in the photo. The button on the left of the housing is not assigned, its function is not known.
- The manual says: the indicator above the active mode lights up white, for Eco and Next Trip it flashes. The flash interval is an assumption.

## Note on controlling the device

The charging current control and the charging mode write directly to the device. Try the controls first during a charge that is not important.

## Entities of the integration

| Purpose | Key in the integration | Type |
|---|---|---|
| Charging current | `amp` | Number |
| Power | `nrg_ptotal` | Sensor, W |
| Car state | `car` | Sensor |
| Reason for charging or not charging | `modelStatus` | Sensor |
| Energy since plug-in | `wh` | Sensor, Wh |
| Total energy | `eto` | Sensor, Wh |
| Error | `err` | Sensor |
| Charging mode | `lmo` | Select |
| Active transaction (chip number) | `trx` | Number |
| Registered RFID cards (older firmware only) | `cards` | Sensor |
| Active RFID card | `active_card` | Sensor |
| “<chip name> total energy” per chip | `cards_0_energy` to `cards_9_energy` | Sensor, Wh |
| “<chip name> last charge energy” per chip | `cards_0_session` to `cards_9_session` | Sensor, Wh |

To show “Charging with PV surplus” the card needs the charging reason (`modelStatus`). This entity is disabled by default in the integration. Without it the card only shows “Charging”.

I derived the assignment of the energy since plug-in to `wh` from the names in the integration. Please check this in your instance.

## Changelog

See `CHANGELOG.md`.

## License

GNU General Public License v3.0 (GPL-3.0), see LICENSE.
