import Tag from '@/components/Tag';
import TagList from '@/components/TagList';

export default function SkillsPage() {
    return (
        <article>
            <h1>Laura Verdoes</h1>
            <p>
                I have close to 20 years of experience with .NET. I was playing
                around with Visual Basic 6 when I was young, and got my first
                job as a developer at a company that was in the process of
                migrating their codebase from Vb6 to Visual Basic .NET, and I
                have been working with C# ever since.
            </p>
            <p>
                As web technologies developed and matured, I learned the basics
                alongside whatever the back-end technologies I was already
                familiar with were developing, such as{' '}
                <Tag name="ASP.NET Web Forms" />. My experience with front-end
                (specifically, client-side) development was not a positive one;
                I was not a fan of the ecosystem and the tooling that was
                available at the time.
            </p>
            <p>
                These past few years, however, I discovered <Tag name="React" />
                , which was a much better fit for me than{' '}
                <Tag name="Angular.js" /> and plain <Tag name="JavaScript" />{' '}
                ever were. I also started to gain an interest in UX/UI design
                and had an opportunity to put it into practice, as I started
                making wireframes with <Tag name="Whimsical" /> and later made a
                complete design in <Tag name="Figma" />.
            </p>

            <TagList name="Languages">
                <Tag name="C#" />
                <Tag name="HTML" />
                <Tag name="CSS" />
                <Tag name="JavaScript" />
                <Tag name="TypeScript" />
                <Tag name="Sass" />
                <Tag name="Visual Basic .NET" />
                <Tag name="Visual Basic 6" />
            </TagList>

            <TagList name="Back-end/desktop technologies">
                <Tag name=".NET" />
                <Tag name=".NET Framework" />
                <Tag name="ASP.NET Core" />
                <Tag name="Entity Framework" />
                <Tag name="Microsoft SQL Server" />
                <Tag name="Windows Forms" />
                <Tag name="Windows Presentation Foundation" />
            </TagList>

            <TagList name="Front-end technologies">
                <Tag name="Node" />
                <Tag name="React" />
                <Tag name="React Router 8" />
                <Tag name="Remix" />
                <Tag name="Next.js" />
                <Tag name="ASP.NET MVC" />
                <Tag name="ASP.NET Razor Pages" />
                <Tag name="ASP.NET Web Forms" />
                <Tag name="Angular.js" />
            </TagList>

            <TagList name="Cloud/hosting">
                <Tag name="Microsoft Azure Cloud" />
                <Tag name="Microsoft Azure App Services" />
                <Tag name="Microsoft Azure Blob Storage" />
                <Tag name="Microsoft Azure SQL Server" />
                <Tag name="Microsoft Entra" />
            </TagList>

            <TagList name="UX/UI Design">
                <Tag name="Figma" />
                <Tag name="Whimsical" />
            </TagList>

            <TagList name="Tools">
                <Tag name="Visual Studio" />
                <Tag name="Visual Studio Code" />
                <Tag name="VSCodium" />
                <Tag name="Git" />
                <Tag name="Microsoft Azure DevOps" />
                <Tag name="GitHub" />
                <Tag name="NuGet" />
                <Tag name="npm" />
                <Tag name="bun" href="https://bun.sh/" />
            </TagList>
        </article>
    );
}
