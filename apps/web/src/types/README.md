# `types/` — app-wide types

Types that genuinely span the whole app, split by subject:

```
types/
  navigation.types.ts
  site.types.ts
  index.ts
```

**Most types belong somewhere else:**

| Type                              | Home                                        |
| --------------------------------- | ------------------------------------------- |
| A domain concept (`Event`)        | `features/<domain>/interfaces/`             |
| API request/response shapes       | `@pundit/contracts` — never redeclared here |
| Component props                   | `<Component>/<Component>.interface.ts`      |
| Types derived from a local config | here, if the config is here                 |

A growing `types/` folder is a warning sign: it means types are being separated
from the code that gives them meaning, and the two drift.

## Interface or type?

`*.interface.ts` for object shapes you would write with the `interface` keyword.
`*.types.ts` for unions, aliases, and types derived with `z.infer`, `typeof`, or
`keyof`. See [docs/conventions/01-naming.md](../../../../docs/conventions/01-naming.md).
