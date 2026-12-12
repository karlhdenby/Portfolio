'use client';

import { ActionIcon, Anchor, Box, Burger, Container, Drawer, Group, Stack, Text, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconMoon, IconSun } from '@tabler/icons-react';
import { profile } from '@/lib/content';
import classes from './Header.module.css';

const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { setColorScheme } = useMantineColorScheme();
  const scheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  const themeToggle = (
    <ActionIcon
      variant="subtle"
      color="gray"
      size="lg"
      aria-label="Toggle color scheme"
      onClick={() => setColorScheme(scheme === 'dark' ? 'light' : 'dark')}
    >
      {scheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
    </ActionIcon>
  );

  return (
    <header className={classes.header}>
      <Container size="lg" h="100%">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <Anchor href="#top" underline="never" c="inherit" className={classes.brand}>
            {profile.name}
          </Anchor>

          <Group gap="lg" visibleFrom="sm">
            {nav.map((item) => (
              <Anchor key={item.href} href={item.href} className={classes.link} underline="never">
                {item.label}
              </Anchor>
            ))}
            {themeToggle}
          </Group>

          <Group gap="xs" hiddenFrom="sm">
            {themeToggle}
            <Burger opened={opened} onClick={toggle} size="sm" aria-label="Open navigation" />
          </Group>
        </Group>
      </Container>

      <Drawer opened={opened} onClose={close} position="right" size="xs" title={<Text fw={600}>Menu</Text>}>
        <Stack gap="md">
          {nav.map((item) => (
            <Anchor key={item.href} href={item.href} onClick={close} c="inherit" fz="lg">
              {item.label}
            </Anchor>
          ))}
        </Stack>
      </Drawer>
      <Box id="top" />
    </header>
  );
}
