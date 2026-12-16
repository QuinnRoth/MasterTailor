import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import addIcon from './assets/add.svg'
import removeIcon from './assets/remove.svg'

import './App.css'


function Item(type, title, startDate, endDate, bulletPoints){
  this.type = type;
  this.title = title;
  this.startDate = startDate;
  this.endDate = endDate;
  this.bulletPoints = bulletPoints;
}

function AddNewItemBtn({ onClick }) {
  return (
    <button
      className="addBtn"
      onClick={onClick}
    >
      Add Item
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
        type="date"
        name="startDate"
      />

      <input
        type="date"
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

function BPRow( {bulletPoint} ){
  return (
    
      <tr>{bulletPoint}</tr>
    
  );
}

function BPTable( {bulletPoints} ){
  const rows = [];

  bulletPoints.forEach((bulletPoint, index) => {
    rows.push(
      <BPRow key={index} bulletPoint={bulletPoint} />
    );
  });

  return (
    <table>
      <tbody>
        {rows}
      </tbody>
    </table>

  );
}

function AddToResumeBtn({ onClick }){
  return (
    <button
      className="addBtn"
      onClick={onClick}
    >
      <img className="add" src={addIcon} alt='Add to Resume'/>
    </button>
  );
}

function RemoveFromResumeBtn({ onClick }){
  return (
    <button
      className="removeBtn"
      onClick={onClick}
    >
      <img className="remove" src={removeIcon} alt="Remove from Resume" />
    </button>
  );
}

function MasterItemContainer( {item, resumeItems, onAddItem, onRemoveItem} ){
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
      
      <ItemContainer item={item}/>
    </div>
  )
}

function ItemContainer( {item} ){
  return (
    <div className="itemContainer"> 
      <h3>
        {item.title}
      </h3>
        <BPTable bulletPoints={item.bulletPoints} />
    </div>
    
  );
}


function MasterContainer({ items, resumeItems, onAddNewItem, onAddItem, onRemoveItem }) {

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
          onRemoveItem={onRemoveItem} />  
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

        {resumeItems.map(item => (
          <ItemContainer key={item.id} item={item} />
        ))}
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
  {id: 1, type: "Project", title: "Project 1", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {id: 2, type: "Project", title: "Project 2", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {id: 3, type: "Project", title: "Project 3", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {id: 4, type: "Project", title: "Project 4", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {id: 5, type: "Project", title: "Project 5", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]}
];

export default function App() {
  const [items, setItems] = useState([]);
  const [nextId, setNextId] = useState(6);
  const [resumeItems, setResumeItems] = useState([])

  function AddNewItem(item) {
    
    const newItem = {
      id: nextId,
      type: item.type,
      title: item.title,
      startDate: item.startDate,
      endDate: item.endDate,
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
      startDate: item.startDate,
      endDate: item.endDate,
      bulletPoints: item.bulletPoints
    };
    setResumeItems( prevItems => [...prevItems, newItem]);
  }

  function RemoveItem(item) {
    setResumeItems(prevItems => 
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
      />
    </div>
  );
}
