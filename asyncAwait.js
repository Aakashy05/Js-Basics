function getUser() {
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Aakash"
            });
        }, 2000);

        console.log("hello world");
        
    });
}

async function fetchUser() {
    try {
        console.log("Fetching Data");
        
        const user = await getUser();
        console.log(user);
        
    } catch (error) {
        console.log(error);
    }
}

fetchUser();