
export async function fetchImagesData(pageIndex, count = 4) {
    try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${pageIndex}&limit=${count}`);
        
        if (!response.ok) {
            throw new Error('Помилка сервера');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Сталася помилка API:', error);
        throw error; 
    }
}