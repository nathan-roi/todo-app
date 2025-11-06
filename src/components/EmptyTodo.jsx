import { EmptyState, VStack } from "@chakra-ui/react";
import { LuClipboardList } from "react-icons/lu";


/**
 * EmptyTodo : Affiche un état vide personnalisé quand il n’y a pas de tâches.
 *
 * Fonctionnement :
 * Utilise le composant EmptyState de Chakra UI pour présenter un message clair
 * avec une icône et un texte invitant l’utilisateur à ajouter des tâches.
 */

export default function EmptyTodo() {

    return (
        <EmptyState.Root>
            <EmptyState.Content>
                <EmptyState.Indicator>
                    <LuClipboardList size={50} />
                </EmptyState.Indicator>
                <VStack textAlign="center" spacing={2}>
                    <EmptyState.Title>No task at the moment</EmptyState.Title>
                    <EmptyState.Description>
                        Add some tasks to make them visible here.
                    </EmptyState.Description>
                </VStack>
            </EmptyState.Content>
        </EmptyState.Root>
    );
}