
import { useState } from "react";

function TaskInput({ onAdd }) {
const [text, setText] = useState("");

const submit = () => {
if (!text.trim()) return;
onAdd(text);
setText("");
};

return ( <div>
<input
placeholder="Add task"
value={text}
onChange={(e) => setText(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && submit()}
/> <button onClick={submit}>Add</button> </div>
);
}

export default TaskInput;
