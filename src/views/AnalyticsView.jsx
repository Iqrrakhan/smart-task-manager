/*function Analytics({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="glass-card" style={{textAlign: 'center'}}>
      <h3>Performance Metrics</h3>
      <h2 style={{fontSize: '3rem', margin: '10px 0'}}>{percent}%</h2>
      <p>Task Completion Rate</p>
      
      <div className="progress-bg">
        <div className="progress-fill" style={{width: `${percent}%`}}></div>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-around', marginTop: '30px'}}>
        <div><h3>{total}</h3><p>Total</p></div>
        <div><h3>{completed}</h3><p>Done</p></div>
        <div><h3>{total - completed}</h3><p>Left</p></div>
      </div>
    </div>
  );
}
export default Analytics;


*/

function AnalyticsView({ lists }) {
const allTasks = lists.flatMap(l => l.tasks);
const completed = allTasks.filter(t => t.completed).length;

return ( <div> <h2>Analytics</h2> <p>Total tasks: {allTasks.length}</p> <p>Completed tasks: {completed}</p> </div>
);
}

export default AnalyticsView;
