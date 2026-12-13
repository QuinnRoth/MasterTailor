import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function Item(type, title, startDate, endDate, bulletPoints){
  this.type = type;
  this.title = title;
  this.startDate = startDate;
  this.endDate = endDate;
  this.bulletPoints = bulletPoints;
}

function AddItemBtn({ onClick }) {
  return (
    <button
      className="addBtn"
      onClick={onClick}
    >
      Add Item
    </button>
  );
}

function NewItemContainer({ onAddItem }) {

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    data.bulletPoints = data.bulletPoints
      .split('\n')
      .filter(point => point.trim() !== '');

    onAddItem(data);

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
    <tr>
      <td>{bulletPoint}</td>
    </tr>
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

function ItemContainer( {item} ){
  return (
    <div class="itemContainer"> 
      <h3>
        {item.title}
      </h3>
        <BPTable bulletPoints={item.bulletPoints} />
    </div>
    
  );
}


function ItemTable({ items, onAddItem }) {

  const [showForm, setShowForm] = useState(false);

  return (
    <div class="projectContainer">
      <h2>Projects</h2>

      {items.map((item, index) => (
        <ItemContainer key={index} item={item} />
      ))}

      <AddItemBtn
        onClick={() => setShowForm(!showForm)}
      />

      {showForm && (
        <NewItemContainer
          onAddItem={(item) => {
            onAddItem(item);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}

function Resume( {items} ){

  return (
      <div class="projectContainer">
        <h2>Projects</h2>

        {items.map((item, index) => (
          <ItemContainer key={index} item={item} />
        ))}
      </div>
    );

}

const ITEMS = [
  {type: "Project", title: "Project 1", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {type: "Project", title: "Project 2", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {type: "Project", title: "Project 3", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {type: "Project", title: "Project 4", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]},
  {type: "Project", title: "Project 5", startDate:"Jul 2024", endDate:"Mar 2026", bulletPoints:["djwdjawoi djwadjoiawjd djwaiodjawiodjawdawiojd  wij da",
  "dowijdoiaw idjwoaidjawo iodwjoi djawo", 
  "dwoidjoiaw dwjiadj idwi d iodja idjwd diwajodiwaj diowjdoiwajdwa"]}
];

export default function App() {
  const [items, setItems] = useState(ITEMS);

  function AddItem(item) {
    const newItem = {
      type: item.type,
      title: item.title,
      startDate: item.startDate,
      endDate: item.endDate,
      bulletPoints: item.bulletPoints
    };

    setItems( prevItems => [...prevItems, newItem]);
  }

  return (
    <div class="app">
      <Resume
      items={items}
      />
      <ItemTable
        items={items}
        onAddItem={AddItem}
      />
    </div>
  );
}
