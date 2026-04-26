let postList = document.getElementById('postList')
let pageNum = document.getElementById('pageNum')
let prevbtn = document.getElementById('prevbtn')
let nextbtn = document.getElementById('nextbtn')

let page = 1
let limit = 3

async function pagination() {
    let called = await fetch('https://jsonplaceholder.typicode.com/posts')
    data = await called.json()
    getData(data)
}

function getData(data){
let start = (page - 1) * limit
let end = start + limit

postList.innerHTML = ""
    data.slice(start,end).map(item=>{
        postList.innerHTML+=`
            <div class="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">

            <div class="p-5">
                <div class="flex items-center justify-between mb-3">
                <span class="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                    User #${item.userId}
                </span>
                <span class="text-xs text-gray-400">ID: ${item.id}</span>
                </div>

                <h2 class="font-semibold text-lg line-clamp-2 mb-2">
                ${item.title.slice(0,20)}
                </h2>

                <p class="text-gray-600 text-sm line-clamp-4">
                ${item.body.slice(0,85)}
                </p>

                <button class="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl transition">
                Read More
                </button>
            </div>

            </div>
        `
    })
    pageNum.innerHTML=`Sehife: ${page}`
    page == 1 ? prevbtn.disabled = true: prevbtn.disabled = false
    end > data.length ? nextbtn.disabled = true: nextbtn.disabled = false
}
prevbtn.onclick = ()=>{
    page--
    pagination()
}
nextbtn.onclick = ()=>{
    page++
    pagination()
}

pagination()