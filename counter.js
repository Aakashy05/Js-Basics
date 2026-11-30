function createCounter(intialCounter){
    let counter = intialCounter;

    return {
        increment(count){
            counter+=count;
        },

        decrement(count){
            counter-=count;
        },
        getCount(){
            return counter;
        }
    };
}

const counter = createCounter(10);
// console.log(counter);

counter.increment(1);
counter.increment(4);
counter.decrement(2);

console.log(counter.getCount());








