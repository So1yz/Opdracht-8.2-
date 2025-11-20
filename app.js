function getValues() {
    Value1 = document.getElementById("input1").value;
    Value2 = document.getElementById("input2").value;

    if (Value1 <= 0 || Value2 <= 0)
    {
        SetResult("Het getal is te laag");
        return false;
    }
    else
    {
        return true;
    }
}

function SetResult(result) {
    resultaat.innerHTML = "Het resultaat: " + result;
}

function Multiply() {
    if (getValues()) {
        Result = Value1 * Value2;
        SetResult(Result);
    }
}

function Divide() {
    if (getValues()) {
        Result = Value1 / Value2;
        SetResult(Result);
    }
}

function Sum() {
    if (getValues()) {
        Result = Value1 + Value2;
        SetResult(Result);
    }
}

function Minus() {
    if (getValues()) {
        Result = Value1 - Value2;
        SetResult(Result);
    }
}
