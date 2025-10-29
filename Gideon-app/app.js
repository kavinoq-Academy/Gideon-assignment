const mockFetchUsers = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: 1, name: 'Alex Architect', company: { name: 'BuildCo' } },
                { id: 2, name: 'Jane Developer', company: { name: 'CodeStream' } }
            ]);
        }, 1000);
    });
};

const processUsers = async () => {
    const users = await mockFetchUsers()

    const simplifiedUsers = users.map(user => {
        const {name, company} = user;
        const {name: companyName} = company
      
        const userNames =  {
            name, 
            companyName
        }

        return userNames;
    })

    return simplifiedUsers

}


processUsers().then(result => console.log(result));
