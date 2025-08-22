
document.getElementById('comment-btn').addEventListener('click', function(){ 
    const commentSentBtn = document.getElementById('Comment-box')
    // console.log(commentSentBtn)
    
    const newComment = commentSentBtn.value;
    // console.log(newComment)

    const CommetnSentContainer = document.getElementById('comment-container');

    // CommetnSentContainer.innerText = newComment;

    let commentElement = document.createElement('p');

    commentElement.classList.add('commentP');
    commentElement.innerText = newComment;


// append the new p tag to the parent 

CommetnSentContainer.appendChild(commentElement);

//clean the text aria on text box

commentSentBtn.value = ' ';


})









































// document.getElementById('comment-btn').addEventListener('click', function () { 
   
//     const commentBox = document.getElementById('Comment-box');
//     // console.log(commentBox)

//     const newComment = commentBox.value;
//     // console.log(newComment)

//     const commentAreaset = document.getElementById('comment-container')
//     // console.log(commentAreaset)
    

//     // creat a comment parragraph 
   
//     const commentP = document.createElement('P')
//     commentP.innerText = newComment;

//     // append the new p tag on parent

//     commentBox.appendChild(commentP);

   
  
// })