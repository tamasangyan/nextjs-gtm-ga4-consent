# P02 Data-flow and storage inventory (blank)

> Blank template. Copy to private storage before filling in. Capture clean-profile observations only; never paste real cookies, live IDs or captures into public places.

## Deployment and scope

- Deployment / environment: `[NAME / URL]`
- Build SHA / date: `[SHA] [DATE]`
- Inventory captured by / reviewer / date: `[NAME] [NAME] [DATE]`
- Next review date: `[DATE]`

## Data-flow map

Describe or link a private diagram: visitor browser -> web host and logs -> CDN/security -> docs host -> GTM container -> GA4 property/region -> exports -> proof store -> form/email provider -> support access -> backups.

| Flow step | System / vendor | Data | Location/region | Purpose | Legal basis (ref) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `[1]` | `[SYSTEM]` | `[DATA]` | `[REGION]` | `[PURPOSE]` | `[REF]` | `[NOTES]` |

## Cookies

| Name / pattern | Necessary or optional | Setter / accessor | Domain, path, flags | Purpose | Data / fields | Recipient | Lifetime / refresh | Deleted on withdrawal? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `[COOKIE]` | `[CATEGORY]` | `[WHO]` | `[ATTRS]` | `[PURPOSE]` | `[FIELDS]` | `[WHO]` | `[LIFETIME]` | `[YES/NO/LIMIT]` |

## Local and session storage

| Key | Type | Setter | Purpose | Contents | Lifetime | State seen |
| --- | --- | --- | --- | --- | --- | --- |
| `[KEY]` | `[LOCAL/SESSION]` | `[WHO]` | `[PURPOSE]` | `[DATA]` | `[LIFETIME]` | `[BEFORE/REFUSED/GRANTED/WITHDRAWN]` |

## Requests, scripts, pixels and hints

| Host / endpoint / pattern | Trigger | Data sent (fields/headers) | Purpose | Recipient / geography | Sent before consent? | After withdrawal? |
| --- | --- | --- | --- | --- | --- | --- |
| `[ENDPOINT]` | `[TRIGGER]` | `[FIELDS]` | `[PURPOSE]` | `[RECIPIENT / COUNTRY]` | `[NO/YES — FIX]` | `[NO/YES — FIX]` |

## Processors, support access and backups

| Processor / system | Role | Access / support locations | Data | Retention / backup schedule | Terms ref | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `[PROCESSOR]` | `[ROLE]` | `[LOCATIONS]` | `[DATA]` | `[RETENTION]` | `[REF]` | `[NOTES]` |

## Docs host (separate)

- Host / logs: `[PROVIDER]`
- Data processed by host: `[LOGS / IP / ETC.]`
- Disclosed in notice? `[YES/NO — REF]`
- Reviewed by / date: `[NAME] [DATE]`

## State matrix

| Item | Before choice | After refusal | After grant | After withdrawal |
| --- | --- | --- | --- | --- |
| `[COOKIE/REQUEST]` | `[PRESENT/ABSENT]` | `[PRESENT/ABSENT]` | `[PRESENT/ABSENT]` | `[PRESENT/ABSENT]` |

## Reconciliation check

- [ ] Every item is needed, disclosed in the privacy notice and cookie notice, and consistent with the vendor register.
- [ ] Nothing unexpected appears before consent or after withdrawal.
- [ ] Docs host is inventoried separately.
