import rss from "@astrojs/rss"

import { getKamui, getWritings } from "@utils/getContent"
import { config } from "@parseConfig"

export async function GET(context) {
  const [writings, kamui] = await Promise.all([getWritings(), getKamui()])
  const items = [...writings, ...kamui].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  )

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: context.site,
    items: items.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      link: `/${entry.collection}/${entry.id}`,
      pubDate: entry.data.date,
    })),
    customData: `<language>${config.site.locale}</language>`,
  })
}
