import { Badge, Group, SimpleGrid, Text } from '@mantine/core';
import { IconSchool } from '@tabler/icons-react';
import { education, skills } from '@/lib/content';
import { Section } from './Section';
import classes from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & education" title="What I work with">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mb={48}>
        {skills.map((s) => (
          <div key={s.group} className={classes.group}>
            <Text fw={600} mb="sm">
              {s.group}
            </Text>
            <Group gap={8}>
              {s.items.map((item) => (
                <Badge key={item} size="lg">
                  {item}
                </Badge>
              ))}
            </Group>
          </div>
        ))}
      </SimpleGrid>

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        {education.map((e) => (
          <Group key={e.school} gap="md" wrap="nowrap" align="flex-start">
            <IconSchool size={26} stroke={1.5} className={classes.icon} />
            <div>
              <Text fw={600}>{e.school}</Text>
              <Text c="dimmed" size="sm">
                {e.detail} · {e.dates}
              </Text>
            </div>
          </Group>
        ))}
      </SimpleGrid>
    </Section>
  );
}
