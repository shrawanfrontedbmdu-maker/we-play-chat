import RootLayout from "@/component/layout/Layout";
import Button from "@/extra/Button";
import Table from "@/extra/Table";
import Pagination from "@/extra/Pagination";
import { openDialog, closeDialog } from "@/store/dialogSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootStore } from "@/store/store";
import { useEffect, useState } from "react";
import TrashIcon from "@/assets/images/delete.svg";
import EditIcon from "@/assets/images/edit.svg";
import ToggleSwitch from "@/extra/TogggleSwitch";
import CommonDialog from "@/utils/CommonDialog";
import { getTags, deleteTag, updateTagStatus } from "@/store/tagSlice";
import TagDialog from "@/component/tag/TagDialog";

const TagPage = () => {
    const dispatch = useDispatch();

    const { dialogue, dialogueType } = useSelector(
        (state: RootStore) => state.dialogue
    );
    const { tags, total, isSkeleton } = useSelector(
        (state: RootStore) => state.tag
    );

    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [page, setPage] = useState<number>(1);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        dispatch(getTags({ start: page, limit: rowsPerPage }));
    }, [dispatch, page, rowsPerPage]);

    const handleChangePage = (_event: any, newPage: any) => setPage(newPage);

    const handleChangeRowsPerPage = (event: any) => {
        setRowsPerPage(parseInt(event, 10));
        setPage(1);
    };

    const handleDelete = (id: string) => {
        setSelectedId(id);
        setShowDeleteDialog(true);
    };

    const confirmDelete = () => {
        if (selectedId) {
            dispatch(deleteTag(selectedId));
            setShowDeleteDialog(false);
        }
    };

    const tagTable = [
        {
            Header: "No",
            Cell: ({ index }: { index: any }) => (
                <span>{(page - 1) * rowsPerPage + parseInt(index) + 1}</span>
            ),
        },
        {
            Header: "Tag Name",
            Cell: ({ row }: { row: any }) => (
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        background: "#f3f0ff",
                        color: "#6b21a8",
                        fontSize: "13px",
                        fontWeight: 600,
                        border: "1px solid #e9d5ff",
                    }}
                >
                    # {row?.name || "-"}
                </span>
            ),
        },
        {
            Header: "Active",
            Cell: ({ row }: { row: any }) => (
                <ToggleSwitch
                    value={row?.isActive}
                    onClick={() => dispatch(updateTagStatus(row?._id))}
                />
            ),
        },
        {
            Header: "Action",
            Cell: ({ row }: { row: any }) => (
                <div className="d-flex justify-content-center gap-2">
                    <button
                        style={{ backgroundColor: "#CFF3FF", borderRadius: "8px", padding: "8px", border: "none" }}
                        onClick={() => dispatch(openDialog({ type: "tag", data: row }))}
                    >
                        <img src={EditIcon.src} alt="Edit" width={22} height={22} />
                    </button>
                    <button
                        style={{ backgroundColor: "#FFE7E7", borderRadius: "8px", padding: "8px", border: "none" }}
                        onClick={() => handleDelete(row?._id)}
                    >
                        <img src={TrashIcon.src} alt="Delete" width={22} height={22} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            {dialogue && dialogueType === "tag" && <TagDialog />}

            <CommonDialog
                open={showDeleteDialog}
                onCancel={() => setShowDeleteDialog(false)}
                onConfirm={confirmDelete}
                text={"Delete"}
            />

            <div className="row mb-3">
                <div className="col-12 d-flex justify-content-between align-items-center">
                    <div className="dashboardHeader primeHeader p-0">
                        <h4 style={{ margin: 0, fontWeight: 600 }}>Tags</h4>
                    </div>
                    <Button
                        className="text-white submitButton"
                        text="+ Add Tag"
                        type="button"
                        onClick={() => dispatch(openDialog({ type: "tag" }))}
                    />
                </div>
            </div>

            <div>
                <Table
                    data={tags}
                    mapData={tagTable}
                    PerPage={rowsPerPage}
                    Page={page}
                    type={"server"}
                />
                <Pagination
                    type={"server"}
                    serverPage={page}
                    setServerPage={setPage}
                    serverPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    totalData={total}
                />
            </div>
        </>
    );
};

TagPage.getLayout = function getLayout(page: React.ReactNode) {
    return <RootLayout>{page}</RootLayout>;
};

export default TagPage;
