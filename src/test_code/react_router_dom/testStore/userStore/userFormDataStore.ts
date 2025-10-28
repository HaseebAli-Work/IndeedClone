import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";



interface Address {
    district: string;
    city: string;
    addressNearBy:string;
}
type designation='Front-end developer'|'Back-end developer'|"Full-stack"|"Designer"|"Tester"

export interface Userinterface {
    firstName: string; //no number! string.length<=50char
    lastName: string    //no number! string.length<=50char
    age:number  //+18 and -60 years
    email:string  // email only
    address:Address; //dis, city, street
    status:boolean;    //active or inactive
    designation:designation; //selectable
    password:string; //min 8 characters long + spacial char + numaric char

}


     


   

interface User {
    user:Userinterface|undefined


}




interface UserActions {
    changeUser: (newUser: Userinterface|undefined) => void;
   
}







export const UserStore = create<User & UserActions>()(
    devtools(
        persist(
            ((set) => ({
                user:undefined,

                changeUser: (newUser) => 
                    set(() => ({user: newUser })),
            })),
            { name: "UserDataStore" }
        )
    )
);