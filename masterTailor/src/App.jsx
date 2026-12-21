import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import addIcon from './assets/add.svg'
import removeIcon from './assets/remove.svg'
import deleteIcon from './assets/delete.svg'


import './App.css'

function AddNewItemBtn({ onClick }) {
  return (
    <button
      className="addBtn"
      onClick={onClick}
    >
      <img className="add" src={addIcon} alt='Add New Project'/>
    </button>
  );
}

function NewItemContainer({ onAddNewItem }) {

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    data.bulletPoints = data.bulletPoints
      .split('\n')
      .filter(point => point.trim() !== '');
    
    onAddNewItem(data);

    event.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="type" required>
        <option value="Project">Project</option>
        <option value="Experience">Experience</option>
      </select>

      <input
        type="text"
        placeholder="Enter Title"
        name="title"
        required
      />

      <input
        type="text"
        placeholder='Start Date'
        name="startDate"
      />

      <input
        type="text"
        placeholder='End Date'
        name="endDate"
      />

      <textarea
        placeholder="Enter Bullet Points (one per line)"
        name="bulletPoints"
        required
      />

      <input type="submit" value="Add" />
    </form>
  );
}

function BPTable( {bulletPoints} ){
  
  return (
   <ul>
      {bulletPoints.map((bulletPoint, index) => (
        <li key={index}>
          {bulletPoint}
        </li>
      ))}
    </ul>
  );
}

function AddToResumeBtn({ onClick }){
  return (
    <button
      className="addBtn resume"
      onClick={onClick}
    >
      <img className="add" src={addIcon} alt='Add to Resume'/>
    </button>
  );
}

function RemoveFromResumeBtn({ onClick }){
  return (
    <button
      className="removeBtn resume"
      onClick={onClick}
    >
      <img className="remove" src={removeIcon} alt="Remove from Resume" />
    </button>
  );
}

function DeleteBtn({ onClick }){
  return (
    <button
      className='deleteBtn'
      onClick={onClick}
      >
        <img className="delete" src={deleteIcon} alt="Delete" />
      </button>
  )
}

function MasterItemContainer( {item, resumeItems, onAddItem, onRemoveItem, onDeleteItem} ){
  const isInResume = resumeItems.some(
    resumeItem => resumeItem.id === item.id
  );

  return (
    <div className={`masterItemContainer ${isInResume ? "inResume" : ""}`}>
      {isInResume ? (
        <RemoveFromResumeBtn 
          onClick = {() => onRemoveItem(item)}
        />
      ) : (
        <AddToResumeBtn 
          onClick= {() => onAddItem(item)}
        /> 
      )}
      <DeleteBtn onClick = {() => onDeleteItem(item)}/>
      
      <ItemContainer item={item}/>
    </div>
  )
}

function ItemContainer( {item, className = ''} ){
  return (  
    <div className={`base-class ${className}`.trim()}> 
      <div style={{display:"flex", justifyContent:"space-between"}}>
        <b>{item.title}</b>
        <b>{item.dates}</b>
      </div>
        <BPTable bulletPoints={item.bulletPoints} />
    </div>
    
  );
}


function MasterContainer({ items, resumeItems, onAddNewItem, onAddItem, onRemoveItem, onDeleteItem }) {

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="masterContainer">
      <h2>Projects</h2>

      {items.map(item => (
        <MasterItemContainer 
          key={item.id}
          item={item}
          resumeItems={resumeItems}
          onAddItem={onAddItem}
          onRemoveItem={onRemoveItem}
          onDeleteItem={onDeleteItem} />  
      ))}

      <AddNewItemBtn
        onClick={() => setShowForm(!showForm)}
      />
      {showForm && (
        <NewItemContainer
          onAddNewItem={(item) => {
            onAddNewItem(item);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}

function ResumeContainer( {resumeItems} ){
  return (
      <div className="resumeContainer">
        <h2>Projects</h2>
        <div className="resumeProjects"> 
        {resumeItems.map(item => (
          <ItemContainer key={item.id} item={item} className="resume"/>
        ))}
      
        </div>
      </div>
    );
}

function JobInput( {onDescSubmit} ){

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    onDescSubmit(data);

    event.target.reset();

  }

  return(
    <form onSubmit={handleSubmit}>
      <textarea className='jobTextArea' placeholder='Paste the job description here.' name='desc' required />
      <input className='jobSubmitBtn' type='submit' value='Submit'/>
    </form>
  )
}

function JobInputContainer( {onDescSubmit} ){

  return (
    <div className='jobInputContainer'>
      <h2>Tailor Your Resume</h2>
      <JobInput
        onDescSubmit={(data) => {onDescSubmit(data);}}
      />
    </div>
  )
}

const ITEMS = [
  {id: 1, type: "Project", title: "Example Project", dates: "Jan 2000 - Present", 
    bulletPoints:[
      "\u2022 This is an example project.",
      "\u2022 Add your own by clicking the Add Project button below.", 
      "\u2022 Paste the job description into the left section and we will pick your most relevant projects"
    ]},
];


export default function App() {

  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("items");

    return savedItems
      ? JSON.parse(savedItems)
      : ITEMS;
  });
  const [nextId, setNextId] = useState(() => {
    const savedItems = localStorage.getItem("items");
    const parsedItems = savedItems ? JSON.parse(savedItems) : ITEMS;

    return parsedItems.length > 0
      ? Math.max(...parsedItems.map(item => item.id)) + 1
      : 1;
  });

  const [resumeItems, setResumeItems] = useState(() => {
    const savedResumeItems = localStorage.getItem("resumeItems");
    
    return savedResumeItems
    ? JSON.parse(savedResumeItems)
    : ITEMS;
    
  })

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("resumeItems", JSON.stringify(resumeItems));
  }, [resumeItems])

  function AddNewItem(item) {
    let dates = '';
    if(item.startDate && item.endDate){
      dates = `${item.startDate}-${item.endDate}`;
    }
    else{
      dates = `${item.startDate}${item.endDate}`
    }
    const newItem = {
      id: nextId,
      type: item.type,
      title: item.title,
      dates: dates,
      bulletPoints: item.bulletPoints
    };

    setItems( prevItems => [...prevItems, newItem]);
    setNextId(prevId => prevId+1);
    
  }

  function AddItem(item) {
    const newItem = {
      id: item.id,
      type: item.type,
      title: item.title,
      dates:item.dates,
      bulletPoints: item.bulletPoints
    };
    setResumeItems( prevItems => [...prevItems, newItem]);
  }

  function RemoveItem(item) {
    setResumeItems(prevItems => 
      prevItems.filter(i => i.id !== item.id));
  }

  function DeleteItem(item) {
    RemoveItem(item);
    setItems( prevItems => 
      prevItems.filter(i => i.id !== item.id));
  }

  async function SendDesc(jobDesc) {
    try {
      const response = await fetch("/api/tailor-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          jobDescription: jobDesc.desc,
          items: items
        })
      });

      if (!response.ok) {
        throw new Error("Failed to tailor resume.");
      }

      const result = await response.json();

      // Convert the returned IDs into resume items.
      const recommendedItems = result.ids
        .map(id => items.find(item => item.id === id))
        .filter(item => item !== undefined);

      setResumeItems(recommendedItems);

    } catch (error) {
      console.error("Error tailoring resume:", error);
      alert("Could not tailor your resume. Check the console for details.");
    }
  }

  return (
    <div className="app">
      <JobInputContainer
        onDescSubmit={SendDesc}
      />
      <ResumeContainer
      resumeItems={resumeItems}
      />
      <MasterContainer
        items={items}
        resumeItems={resumeItems}
        onAddNewItem={AddNewItem}
        onAddItem={AddItem}
        onRemoveItem={RemoveItem}
        onDeleteItem={DeleteItem}
      />
    </div>
  );
}
