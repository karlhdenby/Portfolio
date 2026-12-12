import { SimpleGrid, Stack, Text } from '@mantine/core';
import { profile } from '@/lib/content';
import { Section } from './Section';
import classes from './About.module.css';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="I write the code and support the people who use it." alt>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={48}>
        <Stack gap="md">
          {profile.summary.map((p) => (
            <Text key={p} size="lg" lh={1.65}>
              {p}
            </Text>
          ))}
        </Stack>
        <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="md" className={classes.stats}>
          {profile.stats.map((s) => (
            <div key={s.label} className={classes.stat}>
              <Text className={classes.value}>{s.value}</Text>
              <Text size="sm" c="dimmed">
                {s.label}
              </Text>
            </div>
          ))}
        </SimpleGrid>
      </SimpleGrid>
    </Section>
  );
}
