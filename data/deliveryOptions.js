import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import isWeekend from '../scripts/weekDay.js';

export const deliveryOptions = [
    {
        id: '1',
        deliveryDays: 7,
        priceCents: 0
    }, {
        id: '2',
        deliveryDays: 3,
        priceCents: 499
    }, {
        id: '3',
        deliveryDays: 1,
        priceCents: 999
    }

]

export function getDeliveryOption(deliveryOptionId){

    let deliveryOption;

    deliveryOption = deliveryOptions.find((option) => {
        if (option.id === deliveryOptionId) {
            return true;
        }
    });

    return deliveryOption || deliveryOptions[0];

}

export function calculateDeliveryDate(deliveryOption){
   let deliveryDate = dayjs(); 
   let remainingDays = deliveryOption.deliveryDays;

    
    while (remainingDays > 0){
        deliveryDate = deliveryDate.add(1, 'day'); 

        if(!isWeekend(deliveryDate)){
            remainingDays--; 
        }

    }

   return deliveryDate.format('dddd, MMMM D');

}