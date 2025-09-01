
const validPin = 1234;

// reusable function for add money & cashOut money features

function getInputValueNumber(id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    const inputFieldValueNumber = parseInt(inputFieldValue)
    return inputFieldValueNumber

}

function getInputValue(id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    return inputFieldValue
}


// reusable function to get innerText
function getInnerText(id){
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNumber = parseInt(elementValue)

    console.log(elementValueNumber)
    return elementValueNumber
}

// reusable function to set innerText
function setInnerText(value){
    const availableBalanceElement = document.getElementById('available-balance')
    availableBalanceElement.innerText = value
}


// function to toggle
function handleToggle(id){
    const forms = document.getElementsByClassName('form')
    for(const form of forms){
        form.style.display = 'none'
    }
    document.getElementById(id).style.display = 'block'
}





// add money features

document.getElementById('add-money-btn').addEventListener('click', function(e){
    e.preventDefault()

    // const bank = document.getElementById('bank').value
    const bank = getInputValue('bank')

    //const accountNumber = document.getElementById('account-number').value
    const accountNumber = getInputValue('account-number')

    //const amount = parseInt(document.getElementById('add-amount').value)
    const amount = getInputValueNumber('add-amount')

    const pin = parseInt(document.getElementById('add-pin').value)

    //const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    const availableBalance = getInnerText('available-balance')

    console.log(availableBalance)

    if(accountNumber.length < 11){
        alert('Please provide valid account number')
        return;
    }

    if(pin !== validPin){
        alert('please provide valid pin number')
        return;
    }

    const totalNewAvailableBalance = amount + availableBalance;

    //document.getElementById('available-balance').innerText = totalNewAvailableBalance
    setInnerText(totalNewAvailableBalance)

})


// CashOut money features

document.getElementById('withdraw-btn').addEventListener('click', function(e){
    e.preventDefault()

    const agentNumber = document.getElementById('agent-number').value
    const amount = parseInt(document.getElementById("withdraw-amount").value)
    const pinNumber = document.getElementById('pin-number').value

    if(agentNumber.length < 11){
        alert('Please provide valid agent number')
        return
    }

    if(pinNumber != validPin){
        alert('Please provide valid pin number')
        return
    }

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    const totalNewAvailableBalance = availableBalance - amount;

    document.getElementById('available-balance').innerText = totalNewAvailableBalance
})


// toggling features

document.getElementById('add-buttton').addEventListener('click', function(e){
    // document.getElementById('cash-out-parent').style.display = "none"
    // document.getElementById('add-money-parent').style.display = "block"

    // const forms = document.getElementsByClassName('form')
    // for(const form of forms){
    //     form.style.display = 'none'
    // }
    // document.getElementById('add-money-parent').style.display = 'block'

    handleToggle("add-money-parent")
})

document.getElementById('cash-out-button').addEventListener('click', function(){
    // document.getElementById('add-money-parent').style.display = "none"
    // document.getElementById('cash-out-parent').style.display = "block"

    handleToggle('cash-out-parent')
    
})

document.getElementById('transfer-button').addEventListener('click', function(){
    handleToggle('transfer-money-parent')
})

document.getElementById('bonus-button').addEventListener('click', function(){
    handleToggle('bonus-money-parent')
})

