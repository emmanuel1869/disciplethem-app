import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { BrandTabBar, TabDef } from '../../components/TabBar';
import { useApp } from '../../state/AppState';

const TABS: TabDef[] = [
  { key: 'index', label: 'Home', icon: 'home' },
  { key: 'explore', label: 'Explore', icon: 'search' },
  { key: 'my-stuff', label: 'My stuff', icon: 'bookmark' },
  { key: 'family', label: 'Family', icon: 'person' },
];

export default function TabsLayout() {
  const { state } = useApp();
  if (!state.account) return <Redirect href="/welcome" />;

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state: nav, navigateToTab }) => (
        <BrandTabBar
          tabs={TABS}
          active={nav.routes[nav.index]?.name ?? 'index'}
          onPress={(name) => {
            const route = nav.routes.find((r) => r.name === name);
            if (route) navigateToTab(route.key);
          }}
        />
      )}
    >
      {TABS.map((t) => <Tabs.Screen key={t.key} name={t.key} options={{ title: t.label }} />)}
    </Tabs>
  );
}
