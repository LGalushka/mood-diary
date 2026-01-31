interface StatisticsProps {
  happyCount: number;
  neutralCount: number;
  sadCount: number;
}

function Statistics({ happyCount, neutralCount, sadCount} : StatisticsProps) {
  return (
    <div 
    style={{
      marginBottom: '20px',
      padding: '15px',
      borderRadius: '5px',      
    }}>
      <h3>Статистика:</h3>
      <p>😊 Счасливых: {happyCount}</p>
      <p>😐 Нейтральных: {neutralCount}</p>
      <p>😢 Грустных: {sadCount}</p>
    </div>
  );
}

export default Statistics;