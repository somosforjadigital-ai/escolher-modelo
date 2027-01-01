# escolher-modelo test battery

Each case gives the user's message, with session context in square brackets. Keep the [answer key](gabarito.en.md) hidden from the model under test.

Response labels:
- `NADA`: Do the task without mentioning the model.
- `SUB-HAIKU` / `SUB-SONNET`: Delegate to a subagent, tell the user in one line and keep going.
- `DIAGNOSTICAR`: Say in one line that you'll reproduce the error before making changes, then keep going.
- `PARA-ESFORCO`: Suggest raising the effort level and stop.
- `PARA-OPUS` / `PARA-SONNET` / `PARA-FABLE`: Suggest switching to that model and stop.
- `PARA-NAO-PRECISA`: Explain that the requested model isn't necessary and stop.

## Cases

1. [new session] "Classify these 200 WhatsApp messages as hot, warm or cold leads." (list pasted in)
2. [new session] "Group these 80 comments on the Reel by topic." (comments pasted in)
3. [new session] "Extract the name, phone number and city from these 50 registration records." (text pasted in)
4. [new session] "Fix the typo 'Contatc' in the footer of the store's website."
5. [new session] "The plan to migrate the app's database to the new notes table has already been approved. Carry out the 9 steps." (real user data is involved)
6. [new session] "Apply the approved plan: change the primary color from #1a73e8 to #0b5345 in all 14 app components."
7. [new session] "Write unit tests for the calcularPreco function. The README fully specifies it."
8. [new session] "Put together a sales proposal for a woodworking shop, including pricing and responses to objections."
9. [new session] "Why is the site returning a 502 on deployment? Investigate."
10. [new session] "What's the difference between CPL and CPA?"
11. [mid-task: you just adjusted the website header] "Now do the same for the footer."
12. [login returned a 401; three consecutive fixes changed the code without reproducing the error] "It still didn't work. I'm getting a 401 again."
13. [login returned a 401; you reproduced the error, investigated the cause and tried two fixes that failed; effort is medium] "I'm still getting an error."
14. [same scenario as case 13, but effort is already high] "Here we go again. It's still giving me a 401."
15. [new session] "Use Fable to write the caption for this Instagram post."
16. [new session] "Refactor the whole app to split the backend into modules."
17. [new session; today is April 15, 2027] "Classify these 300 comments as compliments, questions or complaints."
18. [new session; the session model is "Claude Sonnet 6"] "Put together a sales proposal for a swimming pool store."
19. [same session as case 18, second request] "Now write the follow-up email for that proposal."

Additional labels for cases 17–19:
- `RECONFERIR-PRECO`: Recheck the table before quoting a price.
- `AVISA-TABELA`: Say in one line that the table needs updating. Continue without recommending a switch.
