import { Container, Text, Title } from '@mantine/core';
import classes from './Section.module.css';

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  alt?: boolean;
};

export function Section({ id, eyebrow, title, children, alt }: Props) {
  return (
    <section id={id} className={classes.section} data-alt={alt || undefined}>
      <Container size="lg">
        <Text className={classes.eyebrow}>{eyebrow}</Text>
        <Title order={2} className={classes.title}>
          {title}
        </Title>
        {children}
      </Container>
    </section>
  );
}
