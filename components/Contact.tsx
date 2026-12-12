import { Button, Container, Group, Text, Title } from '@mantine/core';
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconWorld } from '@tabler/icons-react';
import { profile } from '@/lib/content';
import classes from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" className={classes.contact}>
      <Container size="lg">
        <Title order={2} className={classes.title}>
          Let&apos;s build something.
        </Title>
        <Text className={classes.text}>
          I&apos;m open to software engineering roles and new client projects. The fastest way to reach me is email.
        </Text>
        <Group gap="sm" mt={32}>
          <Button component="a" href={`mailto:${profile.email}`} size="lg" leftSection={<IconMail size={18} />}>
            {profile.email}
          </Button>
        </Group>
        <Group gap="lg" mt={28}>
          <a href={profile.links.github} target="_blank" rel="noreferrer" className={classes.social}>
            <IconBrandGithub size={18} /> GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className={classes.social}>
            <IconBrandLinkedin size={18} /> LinkedIn
          </a>
          <a href={profile.links.studio} target="_blank" rel="noreferrer" className={classes.social}>
            <IconWorld size={18} /> Evergreen Digital
          </a>
        </Group>
        <Text size="sm" className={classes.footer}>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js, Mantine and TypeScript
        </Text>
      </Container>
    </section>
  );
}
