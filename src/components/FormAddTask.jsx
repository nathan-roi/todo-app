import {Button, Field, Flex, Input, Textarea, Stack} from "@chakra-ui/react";
import {FaPlus} from "react-icons/fa6";
import {useForm} from "react-hook-form";


/**
 * FormAddTask : formulaire pour ajouter une tâche.
 *
 * Props :
 * - setTasks : fonction pour mettre à jour la liste des tâches.
 *
 * Fonctionnement :
 * Valide que "taskName" n'est pas vide, ajoute la tâche à la liste via setTasks, et réinitialise le formulaire.
 */
export default function FormAddTask({ setTasks }){
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const onSubmit = handleSubmit((data) => {
        setTasks((prevTasks) => [...prevTasks, {'title': data.taskTitle, 'description': data.taskDescription}])
        reset()
    })

    return(
        <form onSubmit={onSubmit}>
            <Flex gap="4" align="end">
                <Stack gap='0'>
                    <Field.Root invalid={!!errors.taskTitle}>
                        <Input
                            placeholder={"title"}
                            {...register("taskTitle", { required : true})}
                            // borderBottom="none"
                            borderBottomRadius="0"
                            fontWeight="Bold"
                            fontSize="lg"
                        />
                        <Field.ErrorText>This field is required</Field.ErrorText>
                    </Field.Root>
                    <Field.Root invalid={!!errors.taskDescription}>
                        <Textarea
                            placeholder={"Description"}
                            {...register("taskDescription", { required : true})}
                            size="lg"
                            borderTop="none"
                            borderTopRadius="0"
                        />
                        <Field.ErrorText>This field is required</Field.ErrorText>
                    </Field.Root>
                </Stack>
                <Button type="submit" fontWeight={"bold"} colorPalette='blue' >
                    <FaPlus /> Add
                </Button>
        </Flex>
        </form>
    )
}