function number(value){
    document.getElementById("display").value += value
}
const Delate = () => {
    let hapus = document.getElementById("display")
    hapus.value = ''
}

const hasil = () => {
    let sama = document.getElementById("display")
    
    try {
        sama.value = eval(sama.value)
    } catch (error) {
        
    }
}