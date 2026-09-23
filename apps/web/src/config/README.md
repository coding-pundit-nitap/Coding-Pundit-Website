# `config/` — code-driven configuration

Values that shape the app but are **structural rather than editorial**.

```
config/
  site.config.ts        name, description, contact, social links
  navigation.config.ts  the menu
  index.ts
```

Their types live in `../types/` (`site.types.ts`, `navigation.types.ts`), so a
file holding values holds only values.

## Why isn't this in the CMS?

We split on _who owns the change and what breaks if it is wrong_:

| Kind of content                                | Lives in | Why                                                 |
| ---------------------------------------------- | -------- | --------------------------------------------------- |
| Events, announcements, team, projects, gallery | CMS      | Changes weekly; the club must not need a developer  |
| Navigation structure                           | Code     | Must match routes that exist; a typo is a 404       |
| Club name, contact email, social links         | Code     | Changes once a decade; needed at build time for SEO |
| Layout, design tokens, components              | Code     | It is the software, not content                     |

The test: **would a wrong value here break the site, or just read badly?**
Break the site → code, where review and CI catch it. Read badly → CMS, where
whoever noticed can fix it in a minute.

`NavItem.href` is typed as Next's `Route`, so an entry pointing at a page nobody
built fails the build instead of shipping a 404.
