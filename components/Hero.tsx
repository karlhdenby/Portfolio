import { Badge, Button, Container, Group, Text, Title } from '@mantine/core';
import { IconArrowDown, IconBrandGithub, IconBrandLinkedin, IconMail, IconMapPin } from '@tabler/icons-react';
import { profile } from '@/lib/content';
import classes from './Hero.module.css';

export function Hero() {
  return (
    <section className={classes.hero}>
      <Container size="lg">
        <Group gap="xs" mb="lg">
          <Badge size="lg" leftSection={<span className={classes.dot} />}>
            Open to software engineering roles
          </Badge>
          <Badge size="lg" color="gray" leftSection={<IconMapPin size={14} />}>
            {profile.location}
          </Badge>
        </Group>

        <Title order={1} className={classes.title}>
          {profile.name}
          <span className={classes.role}>{profile.role}</span>
        </Title>

        <Text className={classes.tagline}>{profile.tagline}</Text>

        <Group gap="sm" mt={36}>
          <Button component="a" href="#work" size="md" rightSection={<IconArrowDown size={16} />}>
            See my work
          </Button>
          <Button component="a" href={`mailto:${profile.email}`} size="md" variant="default" leftSection={<IconMail size={16} />}>
            Email me
          </Button>
          <Button component="a" href={profile.links.github} target="_blank" rel="noreferrer" size="md" variant="subtle" color="gray" leftSection={<IconBrandGithub size={16} />}>
            GitHub
          </Button>
          <Button component="a" href={profile.links.linkedin} target="_blank" rel="noreferrer" size="md" variant="subtle" color="gray" leftSection={<IconBrandLinkedin size={16} />}>
            LinkedIn
          </Button>
        </Group>
      </Container>
    </section>
  );
}
