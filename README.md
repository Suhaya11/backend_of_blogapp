# backend_of_blogapp

this is the first full stack application that I've created
and this is the backend part of it.

its simple blog app with feature of user signup and login then user post,like,comment,dislike,report,adminLogin and report decision making by admin

the endpoints and the data needed are as follows

# - ENDPOINTS\*

# 1. SIGN UP

post to /api/users/adduser
this needs
/ unique username
/unique email
/random password of atlest 6 characters

requestbody ={
"email": "aaaa@email.com",
"username": "ssssss",
"password": "sssssss"
}
resposebody = {
"username": "ssssss",
"password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a", // note the password is hashed
"email": "aaaal.otyftdf@wbamh.es.com",// note this response is from echo api which use to randomise email adress but the email should return as one given
"notifications": [],
"\_id": "6b07caf806567665d9688f30",
"createdAt": "2026-11-26T06:00:24.233Z",
"updatedAt": "2026-11-26T06:00:24.233Z",
"\_\_v": 0
}

# 2. LOGIN

post to /api/users/login
this needs
// correct username
//correct password
requestbody = {
"email": "aaaa@email.com",
"username": "ssssss",
"password": "sssssss"
}
resposebody = {
"\_id": "6b07caf806567665d9688f30",
"username": "ssssss",
"password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a",
"email": "aaaal.otyftdf@wbamh.es.com",
"notifications": [],
"createdAt": "2026-11-26T06:00:24.233Z",
"updatedAt": "2026-11-26T06:00:24.233Z",
"\_\_v": 0
}

# GET CURENT USER'S INFORMATION

get to /api/users/me
user must be loggged in

# 3. ADMIN LOGIN

post to /api/yanargizo/login

this needs

// admin username
// admin password
// admin secret
// admin auth

requestbody = { "username": "RANDOM ADMIN USERNAME HERE",
"password": "RANDOM ADMIN PASSWORD HERE"
,"secret":"RANDOM ADMIN SECRET HERE","auth":"RANDOM ADMIN AUTH HERE"}

responsebody = ok

# 4. EDIT USER DETAILS

patch to /api/users/edit
this needs
//new username if change is needed
// new email if change is needed
//password password if change is needed
requestBody = {
"email": "aaaa@email.com",
"username": "ssssss updated"
}
responsebody = {
"\_id": "6b07caf806567665d9688f30",
"username": "ssssss updated",
"password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a",
"email": "aaaab.drzqxfexch@uwmvw.hr.com",
"notifications": [],
"createdAt": "2026-11-26T06:00:24.233Z",
"updatedAt": "2026-11-26T06:15:34.465Z",
"\_\_v": 0
}

# 5. USER LOGOUT

post to /api/users/logout

# 6. GET ALL USER \*ADMIN

get /api/users/

responsebody = [{
"\_id": "6b07caf806567665d9688f30",
"username": "ssssss updated",
"password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a",
"email": "aaaab.drzqxfexch@uwmvw.hr.com",
"notifications": [],
"createdAt": "2026-11-26T06:00:24.233Z",
"updatedAt": "2026-11-26T06:15:34.465Z",
"\_\_v": 0
}] //array of all user exept admin

# 7. GET SINGLE USER BY ID

get /api/users/singleuser/:id where id is the id of desired user
request get /api/users/singleuser/6b07caf806567665d9688f30

responseBody = {
"\_id": "6b07caf806567665d9688f30",
"username": "ssssss updated",
"password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a",
"email": "aaaab.drzqxfexch@uwmvw.hr.com",
"notifications": [],
"createdAt": "2026-11-26T06:00:24.233Z",
"updatedAt": "2026-11-26T06:15:34.465Z",
"\_\_v": 0
}

# 8. GET USER BY CREDENTIALS

    get /api/users/user
    this needs
    // username
    //password

requestBody = {"username": "ssssss updated",
"password": "sssssss"}

    responseBody = {
    "_id": "6b07caf806567665d9688f30",
    "username": "ssssss updated",
    "password": "$2b$12$WbMIl/UceSZWyqpETO7OpOi6CCJ0rTBTxo62KizmgzzZjxlwK1g8a",
    "email": "aaaab.drzqxfexch@uwmvw.hr.com",
    "notifications": [],
    "createdAt": "2026-11-26T06:00:24.233Z",
    "updatedAt": "2026-11-26T06:15:34.465Z",
    "__v": 0

}

# 9. DELETE USER \*ADMIN

    delete to /api/users/user/:id where id is user to be deleted

# post endpoints

# ADD POST

post to /api/posts/

this needs
// title
// body
// user logged in
requestBody = {
"title":"post 2",
"body":"this is the first post at all"
}

responseBody = {
"\_id": "6b07d99bec50a65d388c2b02",
"title": "post 2",
"body": "this is the first post at all",
"createdAt": "2026-11-26T07:02:51.489Z"
}

# GET ALL POST

get to /api/posts/
responseBody = [
{
"\_id": "6b07d824fe84a9310494a019",
"title": "post 1",
"body": "this is the first post at all",
"poster": "6b07caf806567665d9688f30",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T06:56:36.568Z",
"updatedAt": "2026-11-26T06:56:36.568Z",
"**v": 0
},
{
"\_id": "6b07d90b9d151e8d73092d2e",
"title": "post 2",
"body": "this is the first post at all",
"poster": "6b07caf806567665d9688f30",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T07:00:27.023Z",
"updatedAt": "2026-11-26T07:00:27.023Z",
"**v": 0
},
{
"\_id": "6b07d96ca8f1e7eb579ba163",
"title": "post 2",
"body": "this is the first post at all",
"poster": "6b07caf806567665d9688f30",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T07:02:04.832Z",
"updatedAt": "2026-11-26T07:02:04.832Z",
"**v": 0
},
{
"\_id": "6b07d98ca7d84565fc7bf646",
"title": "post 2",
"body": "this is the first post at all",
"poster": "6b07caf806567665d9688f30",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T07:02:36.290Z",
"updatedAt": "2026-11-26T07:02:36.290Z",
"**v": 0
},
{
"\_id": "6b07d99bec50a65d388c2b02",
"title": "post 2",
"body": "this is the first post at all",
"poster": "6b07caf806567665d9688f30",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T07:02:51.489Z",
"\_\_v": 0
}
]

# GET SINGLE POST BY ID

    get to /api/posts/find/:id where id is id of the single post
    get /api/posts/find/6b07d99bec50a65d388c2b02
    responseBody = {
    	"_id": "6b07d99bec50a65d388c2b02",
    	"title": "post 2",
    	"body": "this is the first post at all",
    	"poster": "6b07caf806567665d9688f30",
    	"likes": [],
    	"dislikes": [],
    	"commentCount": 0,
    	"createdAt": "2026-11-26T07:02:51.489Z",

    	"__v": 0
    }

# GET POSTS OF CURRENT USER

get to /api/posts/myPosts
responseBody = [array currentUser's posts]

# EDIT POST BY ITS ID

patch to /api/posts/:id where id is the id of post to be edited
this needs

//title
// body
/api/posts/6b07d824fe84a9310494a019
requestBody = {
"title":"updated post 2",
"body":"This is updated body of former post 1"
}
responseBody = {
"\_id": "6b07e16286888a4be650eccf",
"title": "updated post 2",
"body": "This is updated body of former post 1",
"poster": "sssss",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-26T07:36:02.583Z",
"updatedAt": "2026-11-27T16:15:27.657Z",
"\_\_v": 0
}

# DELETE POST BY ITS ID

delete to /api/posts/:id where id is the id of post to delete and the user must be the owner of the post
/api/posts/6b09ad1a6e24ed6e99a80a15

responseBody = {
"\_id": "6b09ad1a6e24ed6e99a80a15",
"title": "post to delete",
"body": "this is for deletion demonstration",
"poster": "sssss",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-27T16:17:30.696Z",
"updatedAt": "2026-11-27T16:17:30.696Z",
"\_\_v": 0
}

# ADD COMMENT

post to /api/post/reaction/comment
this needs
// postId this is \_id of the post to which comment is on
// message this is the comment body
// user login needed
requestBody = {
"postId":"6b09ad7f6e24ed6e99a80a16",
"message":"hello this is the comment"
}

responseBody = {
"commenter": "6b07dbbac2fdcd74bf8ec073",
"message": "hello this is the comment",
"postId": "6b09ad7f6e24ed6e99a80a16",
"\_id": "6b09ada56e24ed6e99a80a17",
"\_\_v": 0
}

# RETRIEVE SINGLE COMMENT

get to /api/post/reaction/comment/:id where id is the \_id of the comment
/api/post/reaction/comment/6b09ada56e24ed6e99a80a17
responseBody = {
"\_id": "6b09ada56e24ed6e99a80a17",
"commenter": "6b07dbbac2fdcd74bf8ec073",
"message": "hello this is the comment",
"postId": "6b09ad7f6e24ed6e99a80a16",
"\_\_v": 0
}

# EDIT COMMENT BY THE COMMENTER

patch to /api/post/reaction/comment/edit/:id where id is the \_id of the comment to be edited
this needs
// message which is the new comment narration
//user login and ownership is needed
/api/post/reaction/comment/edit/6b09b608f2702be6939aad62
requestBody = { "message":"hello this is the comment but updated"}
responseBody = {
{
"\_id": "6b09b608f2702be6939aad62",
"commenter": "sssss",
"message": "hello this is the comment but updated ",
"postId": "6b09ad7f6e24ed6e99a80a16",
"\_\_v": 0
}
}

# DELETE COMMENT

delete to /api/post/reaction/comment/:id where id is \_id of the comment
this needs
// user login and ownership or admin privillage
/api/post/reaction/comment/6b09b73dee9b93be7f0b0ad7
responseBody = {
"\_id": "6b09b73dee9b93be7f0b0ad7",
"commenter": "sssss",
"message": "hello this is the comment",
"postId": "6b09ad7f6e24ed6e99a80a16",
"\_\_v": 0
}

# GET COMMENTS OF A PERTICULAR POST

//get to /api/post/reaction/comment/post/:id where id is \_id of the post

# ADD OR REMOVE LIKE

post to /api/post/reaction/like
this needs
// postId which is the \_id of the post to like
// user must be logged in and if the post is disliked the dislike will be removed and like will be added

# ADD OR REMOVE DISLIKE

post to /api/post/reaction/dislike
this needs
// postId which is the \_id of the post to dislike
// user must be logged in and if the post is liked the like will be removed and dislike will be added

# REPORT POST

post to /api/reports/post
this needs
// postId which is the \_id of the post to report
// reason which is the string representing the reason for report which in frontEnd you might decide to add dropdown menu or input field
// user must be logged in
requestBody = {
"postId":"6b09c28aee9b93be7f0b0ad8",
"reason":"just trying trying to report the post"
}

responseBody = {
"res": "Succeesfully reported and under admin review",
"reportSend": {
"reason": "just trying trying to report the post",
"reporter": "6b07dbbac2fdcd74bf8ec073",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "pending",
"\_id": "6b09c2a5ee9b93be7f0b0ad9",
"createdAt": "2026-11-27T17:49:25.638Z",
"updatedAt": "2026-11-27T17:49:25.638Z",
"\_\_v": 0
}
}

# GET MY REPORTS

/api/reports/myReports

responseBody={
"postReports": [
{
"_id": "6b09c97432959dce4c69dfac",
"reason": "just trying trying to report the post",
"reporter": "sssss",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "pending",
"createdAt": "2026-11-27T18:18:28.747Z",
"updatedAt": "2026-11-27T18:18:28.747Z",
"__v": 0
}
],
"commentReports": [
{
"_id": "6b09f09432959dce4c69dfae",
"reason": "just testing for the second time",
"reporter": "sssss",
"commentId": "6b09ef9e32959dce4c69dfad",
"status": "pending",
"createdAt": "2026-11-27T21:05:24.076Z",
"updatedAt": "2026-11-27T21:05:24.076Z",
"__v": 0
}
]
}

# DELETE POST REPORT

delete to /api/reports/post/:id where id is \_id of the report
the post must be by the reporter
/api/reports/post/6b09c97432959dce4c69dfac

responseBody = {
"deletedReport": {
"\_id": "6b09c97432959dce4c69dfac",
"reason": "just trying trying to report the post",
"reporter": "sssss",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "pending",
"createdAt": "2026-11-27T18:18:28.747Z",
"updatedAt": "2026-11-27T18:18:28.747Z",
"\_\_v": 0
},
"res": "report is deleted you can make another report if you're not satisfied with this decision"
}

# GET ALL POST REPORTS \*ADMIN

get /api/reports/post
this need admin privillage

# GET ALL REPORTS \*ADMIN

/ap/reports

responseBody = {
"commentReports": [
{
"_id": "6b070d09bd888147093e7d80",
"reason": "just testing for the second time",
"reporter": "6b04af10fdb6912d37ca68d2",
"commentId": "6b05c5481730a4e696af4eff",
"status": "declined",
"createdAt": "2026-11-25T16:30:01.248Z",
"updatedAt": "2026-11-25T16:50:16.648Z",
"__v": 0,
"adminMessage": "the post has'nt been deleted conetent doent go again the community standard if you think this review is wrong you can re-report the post with clear reason"
}
],
"postReports": [
{
"_id": "6b09c2a5ee9b93be7f0b0ad9",
"reason": "just trying trying to report the post",
"reporter": "6b07dbbac2fdcd74bf8ec073",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "pending",
"createdAt": "2026-11-27T17:49:25.638Z",
"updatedAt": "2026-11-27T17:49:25.638Z",
"__v": 0
}
]
}

# REVIEW REPORTS \* ADMIN

patch to /api/reports/review/:id where id is \_id of the report to review
this needs
//admin privillage
// status (which is string of accept or decline for decline it leaves the post or comment and for accept is delete the post or comment)
// adminMessage (which is the message by admin to the reporter on decline or accept for admin to tell the reason for accepting or declining the report)
requestBody = {
"status":"decline","adminMessage":"the post has'nt been deleted conetent doent go again the community standard if you think this review is wrong you can re-report the post with clear reason"
}

responseBody = {
"originalPost": {
"\_id": "6b09c28aee9b93be7f0b0ad8",
"title": "post to comment",
"body": "this is for comment demonstration",
"poster": "sssss",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-27T17:48:58.271Z",
"updatedAt": "2026-11-27T17:48:58.271Z",
"**v": 0
},
"updatedReport": {
"\_id": "6b09c2a5ee9b93be7f0b0ad9",
"reason": "just trying trying to report the post",
"reporter": "6b07dbbac2fdcd74bf8ec073",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "declined",
"createdAt": "2026-11-27T17:49:25.638Z",
"updatedAt": "2026-11-27T21:27:47.994Z",
"**v": 0,
"adminMessage": "the post has'nt been deleted conetent doent go again the community standard if you think this review is wrong you can re-report the post with clear reason"
}
}

requestBody = {
"status":"accept","adminMessage":"the post been deleted conetent does go again the community standard if you think this review is wrong you can re-report the post with clear reason"
}
responseBody = {
"originalPost": {
"\_id": "6b09c28aee9b93be7f0b0ad8",
"title": "post to comment",
"body": "this is for comment demonstration",
"poster": "sssss",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-27T17:48:58.271Z",
"updatedAt": "2026-11-27T17:48:58.271Z",
"**v": 0
},
"removedPost": {
"\_id": "6b09c28aee9b93be7f0b0ad8",
"title": "Reported",
"body": "This post was removed by admin due to it's violation to the community standard ",
"poster": "sssss",
"likes": [],
"dislikes": [],
"commentCount": 0,
"createdAt": "2026-11-27T17:48:58.271Z",
"updatedAt": "2026-11-27T21:30:20.480Z",
"**v": 0
},
"updatedReport": {
"\_id": "6b09c2a5ee9b93be7f0b0ad9",
"reason": "just trying trying to report the post",
"reporter": "6b07dbbac2fdcd74bf8ec073",
"postId": "6b09c28aee9b93be7f0b0ad8",
"status": "accepted",
"createdAt": "2026-11-27T17:49:25.638Z",
"updatedAt": "2026-11-27T21:30:20.472Z",
"\_\_v": 0,
"adminMessage": "the post has'nt been deleted conetent doent go again the community standard if you think this review is wrong you can re-report the post with clear reason"
}
}

# REPORT COMMENT

post to /api/reports/comment
this needs
//commentId which is \_id of comment to report
//reason
requestBody = {
"commentId":"6b09ef9e32959dce4c69dfad",
"reason":"just testing for the second time"
}
responseBody = {
"res": "Succeesfully reported and under admin review",
"reportSent": {
"reason": "just testing for the second time",
"reporter": "sssss",
"commentId": "6b09ef9e32959dce4c69dfad",
"status": "pending",
"\_id": "6b09f09432959dce4c69dfae",
"createdAt": "2026-11-27T21:05:24.076Z",
"updatedAt": "2026-11-27T21:05:24.076Z",
"\_\_v": 0
}
}

# DELETE COMMEN REPORT

delete to /api/reports/comment/:id where id is \_id of report to delete
/api/reports/comment/6b09f09432959dce4c69dfae
resposeBody = {
"deletedReport": {
"\_id": "6b09f09432959dce4c69dfae",
"reason": "just testing for the second time",
"reporter": "sssss",
"commentId": "6b09ef9e32959dce4c69dfad",
"status": "pending",
"createdAt": "2026-11-27T21:05:24.076Z",
"updatedAt": "2026-11-27T21:05:24.076Z",
"\_\_v": 0
},
"res": "report is deleted you can make another report if you're not satisfied with this decision"
}

# GET ALL COMMENTS

get /api/post/reaction/allComments

responseBody = [
{
"_id": "6b05c446680b11c8a1e1e66d",
"commenter": "6b04af5ffdb6912d37ca68d3",
"message": "hello this is the beggigning",
"postId": "6b05bee80a36f2e0f622e6f1",
"__v": 0
},
{
"_id": "6b05c5481730a4e696af4eff",
"commenter": "6b04af5ffdb6912d37ca68d3",
"message": "hello this is the beggigning",
"postId": "6b05c52a1730a4e696af4efe",
"__v": 0
},
{
"_id": "6b05c5581730a4e696af4f00",
"commenter": "6b04af5ffdb6912d37ca68d3",
"message": "hello this is the beggigning",
"postId": "6b05c52a1730a4e696af4efe",
"__v": 0
},
{
"_id": "6b09ada56e24ed6e99a80a17",
"commenter": "6b07dbbac2fdcd74bf8ec073",
"message": "hello this is the comment but updated ",
"postId": "6b09ad7f6e24ed6e99a80a16",
"__v": 0
},
{
"_id": "6b09ef9e32959dce4c69dfad",
"commenter": "sssss",
"message": "hello this is the beggigning",
"postId": "6b07e16286888a4be650eccf",
"__v": 0
}
]

# GET ALL COMMENT'S REPORT \* ADMIN

get to /api/reports/comment

responseBody = [
{
"_id": "6b070d09bd888147093e7d80",
"reason": "just testing for the second time",
"reporter": "6b04af10fdb6912d37ca68d2",
"commentId": "6b05c5481730a4e696af4eff",
"status": "declined",
"createdAt": "2026-11-25T16:30:01.248Z",
"updatedAt": "2026-11-25T16:50:16.648Z",
"__v": 0,
"adminMessage": "the post has'nt been deleted conetent doent go again the community standard if you think this review is wrong you can re-report the post with clear reason"
},
{
"_id": "6b0ac7b762a70a421697767c",
"reason": "just testing for the second time",
"reporter": "RANDOM ADMIN USERNAME HERE",
"commentId": "6b05c5481730a4e696af4eff",
"status": "pending",
"createdAt": "2026-11-28T12:23:19.152Z",
"updatedAt": "2026-11-28T12:23:19.152Z",
"__v": 0
},
{
"_id": "6b0ac7fe62a70a421697767d",
"reason": "just testing for the second time to resolve",
"reporter": "RANDOM ADMIN USERNAME HERE",
"commentId": "6b09ef9e32959dce4c69dfad",
"status": "accepted",
"createdAt": "2026-11-28T12:24:30.820Z",
"updatedAt": "2026-11-28T12:29:06.172Z",
"__v": 0
}
]

# SEND NOTIFICATION \* ADMIN

post to /api/notification/

this needs
//admin privillage
//title (this is for the notification
)
//content (this is the actual body of the notification)
// user (this is \_id of the user to which notification is sent if is a single user notification)
//recieverType (have value of 'single' or 'all' which determine the mode of the notification wheather is intended to be sent to all people or its for a single person)
(requestBody = {
"title":"Trial","content":"this is the first notification on this endpoint"
}
respondBody = {
"title": "Trial",
"content": "this is the first notification on this endpoint",
"recieverType": "all",
"\_id": "6b09f364abac053c6d78ae3a",
"createdAt": "2026-11-27T21:17:24.961Z",
"updatedAt": "2026-11-27T21:17:24.961Z",
"\_\_v": 0
}
)

(

    requestbody = {
    "title":"Trial","content":"this is the first notification on this endpoint",
    "recieverType":"single","user":"6b04af5ffdb6912d37ca68d3"

}

responseBody = {
"title": "Trial",
"content": "this is the first notification on this endpoint",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"\_id": "6b09f432abac053c6d78ae3b",
"createdAt": "2026-11-27T21:20:50.157Z",
"updatedAt": "2026-11-27T21:20:50.157Z",
"\_\_v": 0
}

)

# GET ALL NOTIFICATIONS FOR CURRENT USER

get to /api/notification/

now I'm going to test alll the implemented endpoints if anything is working I can now proceed to frontEnd part of the work

# GET SINGLE NOTIFICATION

/api/notification/find/:id where id is \_id of the notification
login needed

# GET ALL NOTIFICATION \* ADMIN

get to /api/notification/all
[
{
"_id": "6b073e3872d446f835709d80",
"title": "Ready to go to frontend",
"content": "Now you're ready to go to frontend since you finished the backend",
"recieverType": "all",
"createdAt": "2026-11-25T19:59:52.355Z",
"updatedAt": "2026-11-25T19:59:52.355Z",
"__v": 0
},
{
"_id": "6b073ebf72d446f835709d81",
"title": "Ready to go to frontend for single user",
"content": "Now you're ready to go to frontend since you finished the backend",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"createdAt": "2026-11-25T20:02:07.939Z",
"updatedAt": "2026-11-25T20:02:07.939Z",
"__v": 0
},
{
"_id": "6b073f5bfd6851473d7ca09f",
"title": "Ready to go to frontend for single user",
"content": "Now you're ready to go to frontend since you finished the backend",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"createdAt": "2026-11-25T20:04:43.169Z",
"updatedAt": "2026-11-25T20:04:43.169Z",
"__v": 0
},
{
"_id": "6b073f85dd42bcd74c3f175c",
"title": "Ready to go to frontend for single user",
"content": "Now you're ready to go to frontend since you finished the backend",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"createdAt": "2026-11-25T20:05:25.369Z",
"updatedAt": "2026-11-25T20:05:25.369Z",
"__v": 0
},
{
"_id": "6b073f9cdd42bcd74c3f175d",
"title": "Ready to go to frontend for single user",
"content": "Now you're ready to go to frontend since you finished the backend",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"createdAt": "2026-11-25T20:05:48.419Z",
"updatedAt": "2026-11-25T20:05:48.419Z",
"__v": 0
},
{
"_id": "6b09f364abac053c6d78ae3a",
"title": "Trial",
"content": "this is the first notification on this endpoint",
"recieverType": "all",
"createdAt": "2026-11-27T21:17:24.961Z",
"updatedAt": "2026-11-27T21:17:24.961Z",
"__v": 0
},
{
"_id": "6b09f432abac053c6d78ae3b",
"title": "Trial",
"content": "this is the first notification on this endpoint",
"user": "6b04af5ffdb6912d37ca68d3",
"recieverType": "single",
"createdAt": "2026-11-27T21:20:50.157Z",
"updatedAt": "2026-11-27T21:20:50.157Z",
"__v": 0
}
]
