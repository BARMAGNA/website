# Projects, team, and services data

The current content is in `src/constants/projects.json`, `src/constants/members.json`, and `src/constants/services.json`. Components read them through `projects-data.ts` and `services-data.ts`, so only those two files change when an API replaces the JSON. Every field is always present; an empty value is `null` or an empty array. A project can credit one member or several. A member can appear on several projects.

## Project fields

| Field                             | Type                         | Meaning                                                                                                               |
| --------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `id`                              | Slug, unique                 | Stable project ID and URL fragment                                                                                    |
| `title`, `summary`, `description` | Strings                      | Display name, short headline and longer explanation                                                                   |
| `category`, `categoryId`          | Strings                      | Display label and stable key for filtering                                                                            |
| `highlights`                      | String array                 | Key parts of the work                                                                                                 |
| `technologies`                    | String array                 | Ordered display names of tools and frameworks                                                                         |
| `image`                           | `{ src, alt }`               | Cover asset path or URL with alternative text                                                                         |
| `repository`                      | `{ url, private }` or `null` | Repository metadata. Public cards only render links for public repositories.                                          |
| `overviewUrl`, `liveUrl`          | URL or `null`                | Optional project overview and live demo                                                                               |
| `sortOrder`                       | Integer                      | Ascending display order, with `id` as the tie-breaker                                                                 |
| `members`                         | `{ memberId, role }[]`       | Ordered credits. Each `memberId` points to a member record and is unique within the project. An empty array is valid. |

## Member fields

| Field                             | Type                     | Meaning                                                                |
| --------------------------------- | ------------------------ | ---------------------------------------------------------------------- |
| `id`                              | Slug, unique             | Stable key used by project credits and `/team/[member]`                |
| `name`, `role`, `location`, `bio` | String or `null`         | Approved public profile content                                        |
| `avatar`                          | `{ src, alt }` or `null` | Approved portrait. The UI uses initials when this is empty.            |
| `skills`                          | String array             | Skills shown on the profile                                            |
| `socials`                         | `{ label, url }[]`       | Public professional links                                              |
| `lead`                            | Boolean, optional        | Marks the team leader, who stands out wherever the team is shown       |
| `expertise`                       | Groups, optional         | `{ title, summary, skills }[]`. Each group is a sheet on the profile   |
| `placeholder`                     | Boolean                  | Pending profiles stay out of the public directory and project credits. |

## Service fields

| Field                                | Type           | Meaning                                  |
| ------------------------------------ | -------------- | ---------------------------------------- |
| `id`                                 | Slug, unique   | Stable service ID and URL fragment       |
| `title`, `shortTitle`, `description` | Strings        | Full name, short label, and explanation  |
| `problem`                            | String         | The client’s situation, in one sentence  |
| `image`                              | `{ src, alt }` | Cover URL with alternative text          |
| `deliverables`                       | String array   | Ordered list of what the client receives |

## Fixed site content

Text and links that are not API data live in `src/constants` as well. Components keep only layout, icons, and behavior.

- `layout-data.ts`: brand images, navigation, link preview metadata, and the project, service, and team section copy.
- `projects-page-data.ts`: labels for the project pages.
- `services-data.ts`: services, plus the four areas that group them on the Services page.
- `hero-data.ts`: homepage headline, the technology label, and the cities on the planet.
- `about-data.ts`: the name, the eight letters, the process, the principles, and the AI note.
- `project-sketches.ts`: ground, hint and caption of each project sketch. A project without an entry shows no sketch.
- `contact-data.ts`: contact details, form copy, and the letter on the Contact page.
- `technology-data.ts`: technology groups and icons on the Services page.

Icons are stored as string keys and matched to components where they render.

## Backend notes

A relational backend can store credits in a `project_members` table with `project_id`, `member_id`, `role` and `sort_order`. Use the project and member IDs as the composite key. Return credits in display order and include a public member payload or resolve members separately. Omit private repository URLs from public responses. Store images as approved paths or HTTPS URLs and validate outgoing links before publishing.
