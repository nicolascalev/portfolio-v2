import { Button, Title, Text, Divider, Box, SimpleGrid, Group, Anchor } from '@mantine/core';
import AppAvailability from 'components/AppAvailability';
import AppBackButton from 'components/AppBackButton';
import React, { useState } from 'react';

const courses = [
  {
    label: 'Software architecture course',
    issuedBy: 'Platzi',
    date: 'Mar 2021',
  },
  {
    label: 'Introduction to Solidity course',
    issuedBy: 'Platzi',
    date: 'Feb 2022',
  },
  {
    label: 'React.js course',
    issuedBy: 'Platzi',
    date: 'Feb 2021',
  },
  {
    label: 'Vue 3 course',
    issuedBy: 'Platzi',
    date: 'Feb 2021',
  },
  {
    label: 'SQL and MySQL course',
    issuedBy: 'Platzi',
    date: 'Oct 2020',
  },
  {
    label: 'Node.js course',
    issuedBy: 'Platzi',
    date: 'Oct 2020',
  },
  {
    label: 'Full-stack JavaScript development with Sails js course',
    issuedBy: 'Platzi',
    date: 'Jul 2020',
  },
];

function AboutPage() {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <>
      <AppBackButton />
      <Title my="3rem" fw={500}>
        Full-stack developer based in San José, Costa Rica
      </Title>
      <Text size="xl" fw={500}>
        About me
      </Text>
      <Text mt="sm" lineClamp={showAbout ? undefined : 6}>
        I started coding in 2017 at a technical high school in Costa Rica, where I spent three years
        studying computer science. We started with the LAMP stack, then moved on to Node.js, Git and
        GitHub, and for my graduation project I built a full-stack MVC app with .NET Core (C#).
        <br />
        <br />
        At my first job, at Telefónica, I was part of a small team that built in-house automation
        tools for the whole organization, running on the web behind a VPN. I worked on the frontend,
        the APIs and everything in between.
        <br />
        <br />
        At Accenture and Kyndryl I kept doing the same thing on top of my regular work: automating
        repetitive tasks and turning those scripts into tools the rest of the team could use.
        <br />
        <br />
        Between jobs I launched several SaaS products of my own, which taught me a lot about product
        decisions, keeping costs low and shipping fast. Today I work at Wondersauce, building
        full-stack Next.js and WordPress projects for marketing campaigns.
        <br />
        <br />I have my favorite set of tools, but I learn new ones quickly and I enjoy that part of
        the job.
      </Text>
      <Anchor onClick={() => setShowAbout((sa) => !sa)} mb="sm" size="sm">
        {showAbout ? 'Less' : 'More'}
      </Anchor>
      <Group position="apart" align="center">
        <AppAvailability />
        <Button variant="default" component="a" href="/resume.pdf" target="_blank">
          Resume
        </Button>
      </Group>
      <Text mt="3rem" size="xl" fw={500}>
        Experience
      </Text>
      <Text mb="sm" c="dimmed">
        My personal projects matter to my career as much as my work experience, so please check my
        work page as well.
      </Text>
      <Divider />
      <Box py="lg">
        <SimpleGrid cols={1} breakpoints={[{ minWidth: 'sm', cols: 2 }]}>
          <div>
            <Text>Mar 2024 - Present</Text>
            <Text fw={500} size="lg">
              Wondersauce
            </Text>
            <Text>Web Developer</Text>
          </div>
          <div>
            <Text c="dimmed">
              Next.js, TypeScript, React, Node.js, WordPress, PHP.
              <br />
              Build full-stack Next.js apps for marketing campaigns and live events, including
              databases, authentication and interactive experiences.
              <br />
              Build and maintain WordPress websites, from content management to custom plugins.
              <br />
              Lead backend-focused projects and work with both manual and automated (CI/CD)
              deployment pipelines.
            </Text>
          </div>
        </SimpleGrid>
      </Box>
      <Divider />
      <Box py="lg">
        <SimpleGrid cols={1} breakpoints={[{ minWidth: 'sm', cols: 2 }]}>
          <div>
            <Text>Jan 2023 - Mar 2024</Text>
            <Text fw={500} size="lg">
              Independent projects
            </Text>
            <Text>Founder and developer</Text>
          </div>
          <div>
            <Text c="dimmed">
              Launched three SaaS products on my own, handling the development, integrations and
              automation end to end.
              <br />
              Next.js, Prisma, Auth0, Stripe, OpenAI API, Vercel.
            </Text>
          </div>
        </SimpleGrid>
      </Box>
      <Divider />
      <Box py="lg">
        <SimpleGrid cols={1} breakpoints={[{ minWidth: 'sm', cols: 2 }]}>
          <div>
            <Text>Mar 2022 - Dec 2022</Text>
            <Text fw={500} size="lg">
              Kyndryl
            </Text>
            <Text>Frontend Developer</Text>
          </div>
          <div>
            <Text c="dimmed">
              Built and maintained UI components for a cloud project, with unit tests.
              <br />
              Integrated APIs with the application&apos;s state management.
              <br />
              Released new features behind feature flags and fixed CSS and JavaScript bugs.
            </Text>
          </div>
        </SimpleGrid>
      </Box>
      <Divider />
      <Box py="lg">
        <SimpleGrid cols={1} breakpoints={[{ minWidth: 'sm', cols: 2 }]}>
          <div>
            <Text>Mar 2021 - Mar 2022</Text>
            <Text fw={500} size="lg">
              Accenture
            </Text>
            <Text>Web Developer Associate</Text>
          </div>
          <div>
            <Text c="dimmed">
              Built a Vue.js automation toolset that cut repetitive work for the team.
              <br />
              Developed and maintained pages in Adobe Experience Manager (AEM).
            </Text>
          </div>
        </SimpleGrid>
      </Box>
      <Divider />
      <Box py="lg">
        <SimpleGrid cols={1} breakpoints={[{ minWidth: 'sm', cols: 2 }]}>
          <div>
            <Text>Oct 2019 - Apr 2021</Text>
            <Text fw={500} size="lg">
              Telefónica
            </Text>
            <Text>Systems Assistant</Text>
          </div>
          <div>
            <Text c="dimmed">
              Built in-house automation tools with Sails.js, Node.js REST APIs and Vue.js.
              <br />
              Built an internal marketplace for employees during the pandemic.
              <br />
              Introduced a self-hosted Gitea instance to replace FTP deployments.
            </Text>
          </div>
        </SimpleGrid>
      </Box>

      <Text mt="3rem" size="xl" fw={500}>
        Courses
      </Text>
      <Text mb="sm" c="dimmed">
        My full list of courses is on LinkedIn, where they can be verified.
      </Text>
      <Divider />
      {courses.map((course, i) => (
        <div key={i}>
          <Group py="lg" position="apart" align="top" noWrap>
            <div>
              <Text fw={500}>{course.label}</Text>
              <Text c="dimmed">{course.issuedBy}</Text>
            </div>
            <Text className="text__nowrap">{course.date}</Text>
          </Group>
          <Divider />
        </div>
      ))}
    </>
  );
}

export default AboutPage;
