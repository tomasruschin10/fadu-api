// export interface createDireccionBody {
//     ciudad: string;
//     provincia: string;
//     calle: string;
//     referencia: string;
//     latitud: string;
//     longitud: string;

import { User } from "src/models/user.entity";

// } 
export type UserWithcounters = User & {
  opinionCount: number;
  rewardRequestsCount: number;
  actionPoints: number;
  referralCount: number;
  totalPoints: number;
  weeklyPoints:number;
  monthlyPoints: number;
}