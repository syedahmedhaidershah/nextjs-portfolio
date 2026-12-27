// llms.txt, built from the site's own facts so it cannot go stale.
import { SITE } from '@/lib/data';
import { EXPERIENCE_ROWS, PROJECTS } from '@/lib/copy';
import { ABOUT, ARTICLES, PROJECT_PAGES } from '@/lib/pages';
import { abs } from '@/lib/schema';

export const dynamic = 'force-static';

export function GET() {
  const open = PROJECTS.filter((p) => p.href && !p.page);
  const text = `# ${SITE.name}

> ${SITE.description}

${ABOUT.intro[1]}
Role: ${SITE.role}. Also known as: ${SITE.alternateNames.join(', ')}.

## Profiles
- [Site](${abs('/')}): projects, work history and skills
- [About](${abs('/about/')}): who he is, with questions and answers
- [GitHub](${SITE.github}): personal profile
- [LinkedIn](${SITE.linkedin}): personal profile
- [Resume](${abs(SITE.resume)}): PDF
- [Bifrost5](${SITE.company.url}): the company he founded
- [Bifrost5 on GitHub](${SITE.company.github}): company code

Contact: ${SITE.email}

## Projects
${PROJECT_PAGES.map((p) => `- [${p.name}](${abs(`/projects/${p.slug}/`)}): ${p.description}`).join('\n')}
${open.map((p) => `- [${p.title}](${p.href}): ${p.subtitle}`).join('\n')}

## Writing
${ARTICLES.map((a) => `- [${a.title}](${abs(`/writing/${a.slug}/`)}): ${a.description}`).join('\n')}

## Experience
${EXPERIENCE_ROWS.map((j) => `- ${j.position}, ${j.company}, ${j.duration}`).join('\n')}
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
