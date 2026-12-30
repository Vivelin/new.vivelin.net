import { Callout } from '@/components/Callout';
import { RankIcon } from '@/components/RankIcon';
import { RankText } from '@/components/RankText';
import { GitHub, LinkedIn, Socials } from '@/components/Social';
import Tag from '@/components/Tag';
import TagList from '@/components/TagList';
import { IconInfoCircle } from '@tabler/icons-react';

export default function SkillsPage() {
    return (
        <main>
            <h1>Laura Verdoes</h1>
            <p>
                I have close to 20 years of experience with .NET. I was playing around with Visual
                Basic 6 when I was young, and got my first job as a developer at a company that was
                in the process of migrating their codebase from VB6 to Visual Basic .NET, and I have
                been working with C# ever since.
            </p>
            <p>
                As web technologies developed and matured, I learned the basics alongside whatever
                the back-end technologies I was already familiar with were developing, such as
                ASP.NET Web Forms. My experience with front-end (specifically, client-side)
                development was not a positive one; I was not a fan of the ecosystem and the tooling
                that was available at the time.
            </p>
            <p>
                These past few years, however, I discovered React, which was a much better fit for
                me than Angular.js and plain JavaScript ever were. I also started to gain an
                interest in UX/UI design and had an opportunity to put it into practice, as I
                started making wireframes with Whimsical and later made a complete design in Figma.
            </p>
            <Socials>
                <GitHub />
                <LinkedIn />
            </Socials>

            <h2>Skills</h2>
            <Callout
                icon={<IconInfoCircle />}
                className="a-rank"
                title="The rankings are influenced by a mix of skill and preference."
            >
                <ol>
                    <li>
                        <RankText rank="S+">Iridescent:</RankText> Highlighted skills that I have
                        significant experience with. I might have dived into the internals or
                        contributed to these in some way.
                    </li>
                    <li>
                        <RankText rank="S">Orange:</RankText> Expert-level skills with up-to-date
                        knowledge. Coworkers come to me for advice.
                    </li>
                    <li>
                        <RankText rank="A">Purple:</RankText> Skills I’m familiar with, use on a
                        daily basis, and/or have some advanced knowledge of.
                    </li>
                    <li>
                        <RankText rank="B">Blue:</RankText> Basic proficiency, but not used every
                        day, or only used indirectly.
                    </li>
                    <li>
                        <RankText rank="C">Green:</RankText> Basic working proficiency but with
                        outdated knowledge.
                    </li>
                    <li>
                        <RankText rank="D">Gray:</RankText> Particulary outdated skills, mentioned
                        only for reference, or those I have limited experience with and prefer not
                        to use.
                    </li>
                    <li>
                        <RankText rank="F">Red:</RankText> Skills I haven’t used in a long time and
                        would prefer to keep that way.
                    </li>
                </ol>
            </Callout>

            <TagList name="Languages">
                <Tag name="C#" rank="S+" />
                <Tag name="HTML" rank="S" />
                <Tag name="CSS" rank="S" />
                <Tag name="JavaScript" rank="A" />
                <Tag name="TypeScript" rank="A" />
                <Tag name="Sass" rank="B" />
                <Tag name="Visual Basic .NET" rank="C" />
                <Tag name="Visual Basic 6" rank="D" />
            </TagList>

            <TagList name="Back-end/desktop technologies">
                <Tag name=".NET" rank="S+" />
                <Tag name="ASP.NET Core" rank="S" />
                <Tag name="Entity Framework" rank="S" />
                <Tag name="Microsoft SQL Server" rank="A" />
                <Tag name=".NET Framework" rank="A" />
                <Tag name="Windows Forms" rank="B" />
                <Tag name="Windows Presentation Foundation" rank="C" />
            </TagList>

            <TagList name="Front-end technologies">
                <Tag name="React" rank="S" />
                <Tag name="React Router 8" rank="A" />
                <Tag name="Remix" rank="A" />
                <Tag name="Next.js" rank="A" />
                <Tag name="Node" rank="A" />
                <Tag name="ASP.NET MVC" rank="B" />
                <Tag name="ASP.NET Razor Pages" rank="B" />
                <Tag name="ASP.NET Web Forms" rank="C" />
                <Tag name="Angular.js" rank="F" />
            </TagList>

            <TagList name="Cloud/hosting">
                <Tag name="Microsoft Azure App Services" rank="A" />
                <Tag name="Microsoft Azure Blob Storage" rank="A" />
                <Tag name="Microsoft Azure SQL Server" rank="A" />
                <Tag name="Microsoft Azure Cloud" rank="B" />
                <Tag name="Microsoft Entra" rank="B" />
                <Tag name="Microsoft Windows Server" rank="B" />
                <Tag name="Linux" rank="C" />
                <Tag name="NGINX" rank="C" />
                <Tag name="Docker" rank="D" />
            </TagList>

            <TagList name="UX/UI Design">
                <Tag name="Figma" rank="A" />
                <Tag name="Whimsical" rank="C" />
            </TagList>

            <TagList name="Tools">
                <Tag name="Visual Studio" rank="A" />
                <Tag name="Visual Studio Code / VSCodium" rank="A" />
                <Tag name="Git" rank="A" />
                <Tag name="GitHub" rank="A" />
                <Tag name="Microsoft Azure DevOps" rank="B" />
                <Tag name="NuGet" rank="B" />
                <Tag name="npm" rank="B" />
                <Tag name="bun" rank="B" />
            </TagList>
        </main>
    );
}
