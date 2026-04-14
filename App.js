const headingRec = React.createElement("h1", 
    { id: "heading", xyz:"abc"}, 
    "Hello from React sepeRTE FILE!");
//check h1 in elememt now on browser for attributes
//check css applied using id delector for h1
const rootRec = ReactDOM.createRoot(document.getElementById("root"));
//rootRec.render(heading);
//render method converts this heading object into heading tag and puts it on DOM

console.log("check what heading is ", headingRec);
//not html elememnt i.e h1 tag, it is an object, i.e react element

/*
div id= "parent"
    div id="child"
        h1> I AM H1 TAG </H1>
    div
div
*/


/* 3rd arg is what we want to put inside div, that is childen - i.e div id=child */
const rootRec1 = ReactDOM.createRoot(document.getElementById("root"));

const parent = React.createElement(
    "div",
    { id: "parent" },
    React.createElement(
        "div",
        { id: "child" },
        React.createElement(
            "h1",
            { id: "heading1" },
            "I AM H1 TAG"
        )
    )
);

console.log("check what parent is ", parent);

// rootRec1.render(parent);

/*
div id= "parent"
    div id="child"
        <h1> I AM H1 TAG </H1>
        <h1> i am a sibling h1 </h1>
    div
div
*/

const rootRec2 = ReactDOM.createRoot(document.getElementById("root"));

const parent2 = React.createElement(
    "div",
    { id: "parent" },
    React.createElement(
        "div",
        { id: "child" }, 
        [
            React.createElement(
            "h1",
            { id: "heading1" },
            "I AM H1 TAG"
            ),
            React.createElement(
            "h1",
            { id: "heading2" },
            "i am a sibling h1"
            )
        ]
        
    )
);

console.log("check what parent is ", parent);

// rootRec2.render(parent2);


/*
div id= "parent"
    div id="child1"
        <h1> I AM H1 TAG </H1>
        <h1> i am a sibling h1 </h1>
    div
    div id="child2"
        <h1> I AM H1 TAG </H1>
        <h1> i am a sibling h1 </h1>
    div
div
*/

const parent3 = React.createElement(
    "div",
    { id: "parent" },
    [
        React.createElement(
        "div",
        { id: "child1" }, 
        [
            React.createElement(
            "h1",
            { id: "heading1" },
            "I AM H1 TAG"
            ),
            React.createElement(
            "h1",
            { id: "heading2" },
            "i am a sibling h1"
            )
        ]
        ),
        React.createElement(
        "div",
        { id: "child1" }, 
        [
            React.createElement(
            "h1",
            { id: "heading1" },
            "I AM H1 TAG"
            ),
            React.createElement(
            "h1",
            { id: "heading2" },
            "i am a sibling h1"
            )
        ]
        )
    ]

);

rootRec2.render(parent3);

//very complex, we will be  creating html using react in such manner. react is there to make our life easy
//it has JSX to do this kind of job
//this is to only demonstate that react can be written without JSX, using only react
//jSx to help create tag, but this is how core of react is used to create elements

/*whatever we are rendering in root method will replace already existing elements in root
observe it will not append it will replace*/

/*but things or elements out of the root will not be affected
which means react as a library can be applied to small portion inside any appliation,
unlike framework, react is not a full flaged framework*/