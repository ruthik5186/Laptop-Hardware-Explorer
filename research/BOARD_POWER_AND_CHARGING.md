# Motherboard power and battery charging

The adapter label (D07) gives **20 V × 2.25 A = 45 W**. This is a rated output. Lenovo lists a 45 Wh battery option and requires a 65 W adapter for the stated Rapid Charge feature (S01 pp. 3–4). Watts measure power and watt-hours measure energy. Dividing those two 45 figures cannot predict a full charge time. The battery assembly is recorded in D08, but its part number, usable energy and condition remain unknown.

## How the power paths interact (N23)

The diagram follows functions in TI's bq24780S notebook controller example (S43 §§7.1–7.4). It omits wiring and control signals. None of the TI parts discussed here has been identified on this machine.

```mermaid
flowchart LR
    A[Example adapter] --> I[Input detection and protection]
    I --> S[System supply]
    S --> R[Local regulators]
    R --> L[System loads]
    S --> C[Controlled charger]
    C --> B[Protected battery pack]
    B --> F[Battery source switch]
    F --> S
```

The arrows show possible energy paths across operating states. The charging and discharge paths need not conduct simultaneously.

- **Battery only.** With the adapter absent, the example isolates the adapter input. The battery switch can supply the system when operating conditions permit.
- **Adapter present.** The controller checks input validity and drives external MOSFETs to select the supply and block reverse current. Supplying the system and enabling battery charging are separate decisions. Charging also requires valid limits, host permission and acceptable protection conditions.
- **Load rises.** An input current sense circuit lets the controller reduce charging current as the system draws more. In an optional hybrid mode the battery can briefly supplement the adapter. Verification of that mode would require the actual circuit and settings.

**Illustrative power budget (Q03).** Assume 45 W is available at the input, system loads use 30 W and all conversion losses total 3 W. At most 12 W remains for the battery. If the loads rise to 40 W at the same assumed loss, only 2 W remains. Temperature, charge state and controller limits can reduce this further. These values illustrate power sharing and cannot diagnose a slow charge on this unit.

## How a regulator supplies a load (N24)

A buck converter produces a lower voltage from a higher supply. In the continuous-conduction example (S11 §§1–3, 5–7 and S43 §7.3.6), the high-side switch connects the input to an inductor and its current rises. When that switch opens, current continues through a diode or synchronous low-side switch and falls. Repetition supplies the load while the controller adjusts the fraction of each cycle spent on.

| Component | Role in the example |
|---|---|
| Input capacitor | Supplies short switching current pulses and limits disturbance at the input |
| MOSFET switches | Control the current path during each part of the switching cycle |
| Inductor | Stores energy in a magnetic field and limits how quickly current changes. At fixed voltages and switching frequency, higher inductance reduces ripple |
| Output capacitor | Supplies or absorbs the difference between load and inductor current, limiting voltage ripple |
| Feedback divider | Presents a fraction of output voltage to the regulator for comparison with its reference |

For example, when a load suddenly draws more current, inductor current cannot jump instantly. The output capacitor initially supplies the shortfall while the regulator responds. The diagram does not assign a visible coil to a CPU rail. Toshiba's 5 V drive input (T11) constrains the connector supply but cannot identify the regulator that provides it.

## Charge control and pack protection (N25–N26)

**Example charge cycle.** In TI's BQ2461x example (S44 §5 and figure 14), a deeply discharged eligible battery first receives a smaller preconditioning current. Constant-current charging then limits current as voltage rises. At the voltage target, constant-voltage regulation holds voltage while current tapers. The example terminates at a selected low current and includes a backup timer. This explains why the final portion can take longer than extrapolating from early charging suggests.

**Who stops charging?** The bq24780S example instead gives the host responsibility for terminating a charge when full or unsuitable (S43 §7.4.1). The host can configure input current, charge current and charge voltage. Adapter current and battery current are distinct because the voltages differ and system loads share the input.

**Inside a pack.** TI's BQ40Z50-R2 example measures voltage, current and temperature, estimates remaining capacity and reports information over SMBus. Its protection functions cover excessive and low voltage, excessive current, short circuits and high temperature (S45 pp. 1, 3). Capacity estimation answers how much charge remains. Protection determines whether operating conditions are acceptable. The pack manager and motherboard charger are separate roles.

## What the management bus carries (N27)

SMBus carries information such as status or requested limits. The power switches and regulator carry charging current. In SMBus 3.2, open-drain or open-collector outputs pull lines low, and pull-ups restore a high level when devices release them. The specification defines a clock-low timeout window. A low period beyond 25 ms can indicate timeout. A device detecting the condition must reset its communication interface and be ready for a new START by 35 ms (S46 figure 3, §4.2.2 and table 2). These limits concern a held clock, not the duration of a battery charge or ordinary message.

The example pack advertises SMBus 1.1 compatibility. The 3.2 timing lesson does not establish the laptop's bus version, voltage, addresses, controller firmware or wiring. Exact-board claims still require the evidence listed in [D11, D12 and D14](PHASE_1_CHECKLIST.md).

[Source register](SOURCE_REGISTER.md) · [Conceptual power map](POWER_AND_DATA_FLOW.md)
