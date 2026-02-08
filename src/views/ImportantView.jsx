
function ImportantView({ lists }) {
const importantTasks = lists.flatMap(l => l.tasks.filter(t => t.important));

return ( <div> <h2>Important Tasks</h2>
{importantTasks.length === 0 && <p>No important tasks</p>}
{importantTasks.map(t => ( <p key={t.id}>{t.text}</p>
))} </div>
);
}

export default ImportantView;
