//Let us assume the data receiving  from API is unknown
const getData = async () => {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await res.json();
    return data;
};
const printData = async () => {
    let data = await getData();
    if (Array.isArray(data) === true) {
        for (let dataObj of data) {
            if (typeof dataObj === 'object' && dataObj != null) {
                console.log(dataObj);
            }
        }
    }
};
printData();
export {};
