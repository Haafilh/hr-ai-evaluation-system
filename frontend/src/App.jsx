import { useEffect, useState } from "react";
import {
  Container,
  Title,
  Table,
  Card,
  Text,
  Group,
  Badge,
  Button,
  SimpleGrid,
  TextInput,
  Switch,
  useMantineColorScheme
} from "@mantine/core";

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  // Load from backend
  useEffect(() => {
    fetch("http://localhost:5000/candidates")
      .then(res => res.json())
      .then(data => {
        console.log("Loaded from backend:", data);
        setCandidates(data);
      })
      .catch(err => {
        console.error("Backend error:", err);
      });
  }, []);

  // Search filter
  const filtered = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sort by total_score
  const sorted = [...filtered].sort(
    (a, b) => (b.total_score || 0) - (a.total_score || 0)
  );

  // Top 10 leaderboard
  const top10 = sorted.slice(0, 10);

  // KPI
  const topScore = top10.length ? top10[0].total_score : "Loading";

  function getColor(level) {
    if (level >= 80) return "green";
    if (level >= 60) return "yellow";
    return "red";
  }

  // Fake skill heatmap (visual only — backend doesn’t provide skills yet)
  function generateSkills() {
    return [
      { name: "Crisis", level: Math.floor(Math.random() * 40) + 60 },
      { name: "Sustainability", level: Math.floor(Math.random() * 40) + 60 },
      { name: "Motivation", level: Math.floor(Math.random() * 40) + 60 }
    ];
  }

  return (
    <Container p="xl">

      {/* Header Controls */}
      <Group justify="space-between" mb="xl">
        <TextInput
          placeholder="🔍 Search candidates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          w={300}
        />

        <Group>
          <Text size="sm">🌙 Dark Mode</Text>
          <Switch
            checked={colorScheme === "dark"}
            onChange={() => toggleColorScheme()}
          />
        </Group>
      </Group>

      {/* KPI SECTION */}
      <SimpleGrid cols={2} mb="xl">
        <Card shadow="sm" padding="lg">
          <Text>Total Candidates</Text>
          <Title order={2}>{filtered.length}</Title>
        </Card>

        <Card shadow="sm" padding="lg">
          <Text>Top Score</Text>
          <Title order={2}>{topScore}</Title>
        </Card>
      </SimpleGrid>

      {/* LEADERBOARD */}
      <Title order={2} mb="sm">
        🏆 Top 10 Candidates
      </Title>

      <Table striped highlightOnHover mb="xl">
        <thead>
          <tr>
            <th>Name</th>
            <th>Total Score</th>
          </tr>
        </thead>
        <tbody>
          {top10.map((c, i) => (
            <tr key={i}>
              <td>{c.name}</td>
              <td>{c.total_score}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* CANDIDATE CARDS */}
      <Title order={2} mb="md">
        Candidate Profiles
      </Title>

      <SimpleGrid cols={2}>
        {top10.map((person, index) => {
          const skills = generateSkills();

          return (
            <Card key={index} shadow="sm" padding="lg">
              <Group justify="space-between" mb="xs">
                <Text fw={500}>{person.name}</Text>
                <Badge>{person.experience} yrs</Badge>
              </Group>

              <Text size="sm" mb="sm">
                Skill Heatmap
              </Text>

              <Group spacing="xs" mb="md">
                {skills.map((skill, i) => (
                  <Badge key={i} color={getColor(skill.level)}>
                    {skill.name} — {skill.level}
                  </Badge>
                ))}
              </Group>

              <Button fullWidth variant="light">
                Share Candidate
              </Button>
            </Card>
          );
        })}
      </SimpleGrid>

    </Container>
  );
}
