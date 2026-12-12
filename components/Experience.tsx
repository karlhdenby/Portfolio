import { Anchor, List, ListItem, Text, Timeline, TimelineItem, Title } from '@mantine/core';
import { experience } from '@/lib/content';
import { Section } from './Section';
import classes from './Experience.module.css';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" alt>
      <Timeline bulletSize={14} lineWidth={2} active={0} className={classes.timeline}>
        {experience.map((job) => (
          <TimelineItem key={job.company + job.title}>
            <Text size="sm" c="dimmed" mb={4}>
              {job.dates} · {job.location}
            </Text>
            <Title order={3} className={classes.role}>
              {job.title}
            </Title>
            <Text fw={600} c="evergreen" mb="sm">
              {job.href ? (
                <Anchor href={job.href} target="_blank" rel="noreferrer" inherit>
                  {job.company}
                </Anchor>
              ) : (
                job.company
              )}
            </Text>
            <List spacing={6} size="md" className={classes.points}>
              {job.points.map((pt) => (
                <ListItem key={pt}>{pt}</ListItem>
              ))}
            </List>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
