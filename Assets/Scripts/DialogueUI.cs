using TMPro;
using UnityEngine;

public class DialogueUI : MonoBehaviour
{
    [SerializeField] private TMP_Text speakerName;
    [SerializeField] private TMP_Text dialogueText;


    public void ShowDialogue(string speaker, string line)
    {
        speakerName.text = speaker;
        dialogueText.text = line;
    }
}