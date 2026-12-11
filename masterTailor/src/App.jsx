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

function AddItem(){

}

function AddItemBtn(){
  return (
    <div>
      <button>
        Click Me
      </button>
    </div>
  )
}

function NewItemContainer(){
  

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
    <div> 
      <h3>
        {item.title}
      </h3>
        <BPTable bulletPoints={item.bulletPoints} />
    </div>
    
  );
}


function ItemTable( {items} ) {
  const rows = [];

  items.forEach((item, index) => {
    rows.push(
      <ItemContainer key={index} item={item} />
    );

  })

  return (
    <div>
      <h1>
        hello
      </h1>
      {rows}
      <AddItemBtn />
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
  return <ItemTable items={ITEMS} />;
}
