import { Anchor, Badge, Group, List, ListItem, SimpleGrid, Text, Title } from '@mantine/core';
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { projects } from '@/lib/content';
import { Section } from './Section';
import classes from './Work.module.css';

export function Work() {
  return (
    <Section id="work" eyebrow="Selected work" title="Sites and tools I've built for real businesses">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        {projects.map((p) => (
          <article key={p.name} className={classes.card}>
            <Text className={classes.kind}>{p.kind}</Text>
            <Title order={3} className={classes.name}>
              {p.name}
            </Title>
            <Text c="dimmed" lh={1.6} mb="md">
              {p.description}
            </Text>
            <List size="sm" spacing={4} mb="lg" className={classes.list}>
              {p.highlights.map((h) => (
                <ListItem key={h}>{h}</ListItem>
              ))}
            </List>
            <Group gap={6} mb="lg">
              {p.tags.map((t) => (
                <Badge key={t} color="gray">
                  {t}
                </Badge>
              ))}
            </Group>
            <Group gap="lg" mt="auto">
              {p.live && (
                <Anchor href={p.live} target="_blank" rel="noreferrer" className={classes.link}>
                  Visit site <IconArrowUpRight size={16} />
                </Anchor>
              )}
              {p.code && (
                <Anchor href={p.code} target="_blank" rel="noreferrer" c="dimmed" className={classes.link}>
                  <IconBrandGithub size={16} /> Code
                </Anchor>
              )}
            </Group>
          </article>
        ))}
      </SimpleGrid>
    </Section>
  );
}
