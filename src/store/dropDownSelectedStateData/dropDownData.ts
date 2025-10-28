import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";



export interface Product {
    id: number,
    name: string,
    price: number,
    // inCart: boolean,
    productImg?: string,
    // numberInCart:number,
    
}


     


   

interface Products {
    products: Product[] | [];


}




interface ProdActions {
    addProduct: (newProd: Product) => void;
    removeProduct: (id: number) => void;
    // addToCartList: (id: number) => void;
    // incrementNumberInCart:(id:number)=>void;
    // decrementNumberInCart:(id:number)=>void;
}



const initialProducts: Product[] = [
    { id: 1, name: 'nike X jordan', price: 2000,},
    

];



export const ProductStore = create<Products & ProdActions>()(
    devtools(
        persist(
            ((set) =>
            ({
                products: initialProducts,

                addProduct: (newProduct: Product) => set((state) => ({ products: [...state.products, newProduct] })),
                removeProduct: (id: number) => set((state) => ({ products: state.products.filter((item: Product) => item.id != id) })),
                // addToCartList: (id: number) => set((state) => ({
                //     products: state.products.map((item) => {
                //         if (item.id === id) {
                //             item.inCart = !item.inCart
                //             if(item.inCart===true){
                //                 item.numberInCart+=1
                //             }
                //             // if(item.inCart===false && item.numberInCart>0){
                //             //     item.numberInCart-=1;
                //             // }
                //             console.log(item.id+item.inCart.toString()+item.numberInCart)
                //         }
                //         return item
                //     })
                // })),
                // incrementNumberInCart: (id: number) => set((state) => ({
                //         products: state.products.map((item) => {
                //             if (item.id === id) {

                //                     item.numberInCart+=1

                //                 console.log(item.id+item.inCart.toString()+item.numberInCart)
                //             }
                //             return item
                //         })
                //     })),
                // decrementNumberInCart: (id: number) => set((state) => ({
                //         products: state.products.map((item) => {
                //             if (item.id === id) {
                //                     item.numberInCart-=1
                //                 if(item.numberInCart==0)
                //                 {
                //                     item.inCart= false;

                //                 }
                //                 console.log(item.id+item.inCart.toString()+item.numberInCart)
                //             }
                //             return item
                //         })
                //     })),


            })),
            {name:"productData"}
        )
    )
)