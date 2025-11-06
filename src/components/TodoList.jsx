import {CheckboxCard, CheckboxGroup, IconButton, Text, Stack, Flex} from "@chakra-ui/react"
import { RiDeleteBin6Line } from "react-icons/ri";
import { useState } from "react";
import EmptyTodo from "./EmptyTodo.jsx";


/**
 * TodoList : Affiche une liste de tâches avec cases à cocher et suppression.
 *
 * Props :
 * - taskList : tableau des tâches à afficher.
 * - onDelete : fonction appelée avec l'index d'une tâche à supprimer.
 *
 * Fonctionnement :
 * Gère localement les tâches cochées via un état, met à jour cet état lors des interactions.
 * Affiche un composant vide (EmptyTodo) si la liste est vide.
 * Permet de supprimer une tâche et de décocher la case correspondante (car sinon si on rajoute une tâche après en avoir supprimée une elle apparaît déjà cochée)
 */

export default function TodoList({ taskList, onDelete }) {
    const [checkedTasks, setCheckedTasks] = useState([])

    const handleDelete = (index) => {
        setCheckedTasks(prev => prev.filter((taskIndex) => taskIndex !== index))
    }

    return(
        <CheckboxGroup onValueChange={setCheckedTasks} value={checkedTasks}>
            <Stack gap="2">
                {taskList.length === 0
                    ? <EmptyTodo />
                    : taskList.map((task, i) => {
                        const isChecked = checkedTasks.includes(i)
                        return (
                            <Flex key={i} gap="4" justify="space-between" align="center" >
                                <CheckboxCard.Root
                                    value={i}
                                    size="sm"
                                    variant="surface"
                                    minW="300px"
                                    bg={{_dark:'blue.700'}}
                                    // colorPalette='blue'
                                    opacity={isChecked && {base:0.3, _dark:0.5}}
                                    _hover={{
                                        cursor: "pointer"
                                    }}
                                >
                                    <CheckboxCard.HiddenInput/>
                                    <CheckboxCard.Control>
                                        <CheckboxCard.Content>
                                            <CheckboxCard.Label
                                                as={Text}
                                                color={isChecked ? {base:"gray", _dark:"white"} : {base: "black", _dark:"white"}}
                                                textDecoration={isChecked ? "line-through" : "none"}
                                                transition="all 0.2s ease"
                                            >
                                                {task.title}
                                            </CheckboxCard.Label>
                                            <CheckboxCard.Description
                                                as={Text}
                                                color={isChecked ? {_dark:"gray.200"} : {_dark:"gray.100"}}
                                                textDecoration={isChecked ? "line-through" : "none"}
                                                transition="all 0.2s ease"
                                            >
                                                {task.description}
                                            </CheckboxCard.Description>
                                        </CheckboxCard.Content>
                                        <CheckboxCard.Indicator
                                            opacity={isChecked && 0.2}
                                            border={{_dark:'1px solid white'}}
                                            _hover={{cursor: 'pointer'}}
                                        />
                                    </CheckboxCard.Control>
                                </CheckboxCard.Root>
                                <IconButton
                                    aria-label="delete-task"
                                    colorPalette="red"
                                    size="sm"
                                    opacity={isChecked && 0.3}
                                    _hover={{
                                        opacity:"1",
                                        transition: "all 0.1s ease-in"
                                    }}
                                    onClick={() => {onDelete(i); handleDelete(i)}}
                                >
                                    <RiDeleteBin6Line/>
                                </IconButton>
                            </Flex>
                        )}
                    )
                }
            </Stack>
        </CheckboxGroup>
    )
}