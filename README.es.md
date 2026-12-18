# ARA 1617 · Laboratorio de Presión en Fluidos

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1617 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1617 logo" width="96" align="left">

**Presión con la profundidad y empuje, de la piscina a la inmersión profunda.**

Laboratorio de Presión en Fluidos is a local, private TypeScript agent (diving depth gauge, accent #34d399). Interfaz trilingüe: inglés por defecto, portugués y español en el selector visible EN/PT/ES, preferencia guardada en `localStorage`.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies (standard library only), server bound to
`127.0.0.1:16170`.

<br clear="left">

![Interfaz](assets/print.png)

## Qué hace

Entradas:
- `depthM` — Profundidad (m), demo 10, range 0–11000
- `density` — Densidad del fluido (kg/m³), demo 1000, range 1–20000
- `volumeM3` — Volumen sumergido (m³), demo 0.02, range 0–1000
- `gravity` — Gravedad (m/s²), demo 9.81, range 0.1–100

Salidas:
- `gaugeKpa` — Presión manométrica (kPa)
- `absoluteKpa` — Presión absoluta (kPa)
- `gaugeAtm` — Presión manométrica (atm)
- `buoyancy` — Empuje (N)
- `displacedKg` — Masa de fluido desplazada (kg)

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1617 demo
ARA 1617 Fluid Pressure Lab — demo (2026-12-18)
  gaugeKpa = 98.1000 kPa
  absoluteKpa = 199.4250 kPa
  gaugeAtm = 0.9682 atm
  buoyancy = 196.2000 N
  displacedKg = 20.0000 kg
```

## Cómo ejecutarlo

```console
./bin/ara1617 demo
./bin/ara1617 calculate exemplo/input.json
./bin/ara1617 grafico assets/grafico.svg
./bin/ara1617 serve   # http://127.0.0.1:16170
./bin/ara1617 --version
```

`--lang en|pt|es` is accepted on the CLI demo heading.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1617","porta":16170}`
- `GET /api/demo` → demo input and values
- `POST /api/calculate` with the JSON inputs above → `{"values":[...]}`

## Pruebas

```console
make check
```

Tests cover the physics core against known values, input validation,
the trilingual page (same i18n key set in EN/PT/ES, selector and saved
preference), the three linked READMEs, and the deterministic chart diff.

## Privacidad

Local-first: inputs never leave the machine, the server listens only on
`127.0.0.1:16170`, and there are no external requests, CDNs or telemetry.

## Límites honestos

Densidad y gravedad constantes; el agua de mar cambia un poco los valores reales. No es una computadora de buceo. Educational model, not a substitute for professional
measurement, engineering sign-off or official guidance.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
