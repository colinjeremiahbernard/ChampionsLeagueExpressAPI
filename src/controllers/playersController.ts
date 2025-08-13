import { Request, Response } from "express";
import * as service from "../services/playersService";
import { statisticsModel } from '../models/statisticsModel';

export const getPlayer = async (req: Request, res: Response) => {
    const httpResponse = await service.getPlayerService();
    
    return res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response)=> {
    const id = parseInt(req.params.id);
    const httpResponse = await service.getPlayerByIdService(id);

    if(!httpResponse) {
        return res.status(404).json({message: "Player not found"});
    }
   return res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async(req:Request, res:Response) => {
    const bodyValue = req.body;
    const httpResponse = await service.createPlayerService(bodyValue);
    if(!httpResponse) {
        return res.status(400).json({message: "Invalid player data"});
    }
     return res.status(httpResponse.statusCode).json(httpResponse.body);
     };
console.log("GET /api/players route hit");


    

export const deletePlayer = async (req:Request, res:Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await service.deletePlayerService(id);

     if(!httpResponse) {
        return res.status(404).json({message: "Player not found"});
     }

    return res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
   const id = parseInt (req.params.id); 
   const bodyValue: statisticsModel = req.body;
   const httpResponse = await service.updatePlayerService(id, bodyValue);

   if(!httpResponse) {
    return res.status(404).json({
        message:"Player not found"
    });
   };
    return res.status(httpResponse.statusCode).json(httpResponse.body);
};
