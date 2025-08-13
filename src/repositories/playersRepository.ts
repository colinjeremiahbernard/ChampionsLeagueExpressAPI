import { PlayerModel } from "../models/playerModel";
import { statisticsModel } from "../models/statisticsModel";


const database: PlayerModel[] = [
   
  {
    id: 1,
    name: "Lionel Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "RW",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 92,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65
    }
  },
  {
    id: 2,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "ST",
    statistics: {
      Overall: 91,
      Pace: 89,
      Shooting: 94,
      Passing: 75,
      Dribbling: 80,
      Defending: 45,
      Physical: 88
    }
  },
  {
    id: 3,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "CM",
    statistics: {
      Overall: 91,
      Pace: 74,
      Shooting: 86,
      Passing: 93,
      Dribbling: 88,
      Defending: 64,
      Physical: 78
    }
  },
  {
    id: 4,
    name: "Kylian Mbappé",
    club: "Paris Saint-Germain",
    nationality: "France",
    position: "ST",
    statistics: {
      Overall: 92,
      Pace: 97,
      Shooting: 89,
      Passing: 80,
      Dribbling: 92,
      Defending: 39,
      Physical: 77
    }
  },
  {
    id: 5,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Netherlands",
    position: "CB",
    statistics: {
      Overall: 89,
      Pace: 78,
      Shooting: 60,
      Passing: 71,
      Dribbling: 70,
      Defending: 91,
      Physical: 86
    }
  }
];


export const findAllPlayers = async ():Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async (id:number):Promise<PlayerModel | undefined> => {
    return database.find(player => player.id === id); 
}; 

export const insertPlayer = async(player: PlayerModel) => {
  database.push(player);
}

export const deleteOnePlayer = async (id:number) => {
  const index = database.findIndex((p) => p.id === id);

  if(index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;
};

export const findAndModifyPlayer = async (id: number, statistics: statisticsModel): Promise<PlayerModel> => {
   const playerIndex = database.findIndex(player => player.id === id);
   if(playerIndex !== -1) {
      database[playerIndex].statistics = statistics;
   }
   return database[playerIndex];
};