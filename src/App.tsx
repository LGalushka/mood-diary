import { useEffect, useState } from "react";
import MoodSelector from "./components/MoodSelector";
import Statistics from "./components/Statistics";
import EntryCard from "./components/EntryCard";
import NameInput from "./components/NameInput";
import AddButton from "./components/AddButton";
import EmptyState from "./components/EmptyState";

type Mood = "😊" | '😐' | '😢';

type Entry = {
  id: number,
  name: string,
  mood: Mood,
  timestamp: string
}

function App() {
  

  const [name, setName] = useState<string>('');
  const [mood, setMood] = useState<Mood | ''>('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [nextId, setNextId] = useState<number>(0);

  useEffect(() => {
    document.title = `Дневник: ${entries.length} записей`;
  }, [entries])

  function getCuttentDateTime(){
    const now = new Date();
    return now.toLocaleString();
  }

  function addEntry() {
    if(name.trim() !== '' && mood !== '') {
      const newEntry: Entry = {
        id: nextId,
        name: name,
        mood: mood,
        timestamp: getCuttentDateTime()
      };

      setEntries([...entries, newEntry]);
      setNextId(nextId + 1);
      setName('');
      setMood('');
    }
  }
  
  function removeEntry(idToRemove: number) {
    setEntries(entries.filter(entry => entry.id !== idToRemove));
  }

  const happyCount = entries.filter(item => item.mood === '😊').length;
  const neutralCount = entries.filter(item => item.mood === '😐').length;
  const sadCount = entries.filter(item => item.mood === '😢').length;

  return (
    <div style={{ padding: "20px", fontFamily: 'Arial'}}>
      <h1>📔 Дневние настроения</h1>

    <div style={{ marginBottom: "10px"}}>
    <NameInput
    name={name}
    setName={setName}
    onEnter={addEntry}
    />
    </div>

    <div style={{ display: 'flex', gap: '10px'}}>
    <MoodSelector
    selectedMood={mood}
    onMoodSelect={setMood}
    />

    <AddButton 
    onClick={addEntry}
    disabled={!name || !mood}
    />

  </div>
  <Statistics
  happyCount={happyCount}
  neutralCount={neutralCount}
  sadCount={sadCount}
  />

    {entries.length === 0 ? (
      <EmptyState />
    ) : (
      <ul style={{listStyle: 'none', padding: '0'}}>

        {entries.map(item => (
        <EntryCard
        key={item.id}
        name={item.name}
        mood={item.mood}
        timestamp={item.timestamp}
        onRemove={() => removeEntry(item.id)}
        />
        ))}
      </ul>
    )}
    </div>

  )
}

export default App;